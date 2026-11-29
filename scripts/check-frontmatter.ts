import { Effect, FileSystem, Path, Schema } from "effect";
import { Yaml } from "effect/encoding";
import { NodeFileSystem, NodePath } from "@effect/platform-node";

class CheckError extends Schema.TaggedError<CheckError>()("CheckError", {
  message: Schema.String,
}) {}

const repository = new URL("../", import.meta.url);
const HostPolicy = Schema.Struct({
  policy: Schema.Struct({ allow_implicit_invocation: Schema.Literal(false) }),
});

const frontmatterSchema = (name: string) => Schema.Struct({
  name: Schema.Literal(name).check(
    Schema.isPattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    Schema.isMaxLength(64),
  ),
  description: Schema.String.check(Schema.isPattern(/\S/, { message: "description must be nonempty" })),
  "disable-model-invocation": Schema.Literal(true),
});

type FrontmatterReport = {
  skills: number;
  errors: ReadonlyArray<string>;
};

const readYaml = Effect.fnUntraced(function*(source: string, frontmatter = false) {
  const fs = yield* FileSystem.FileSystem;
  const text = yield* fs.readFileString(source).pipe(
    Effect.mapError((error) => new CheckError({ message: error.message })),
  );
  const yaml = frontmatter ? /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text)?.[1] : text;
  if (yaml === undefined) {
    return yield* new CheckError({ message: "missing YAML frontmatter" });
  }
  return yield* Effect.try({
    try: () => Yaml.parse(yaml),
    catch: (error) => new CheckError({ message: String(error) }),
  });
});

const diagnostics = <A, E extends { readonly message: string }, R>(
  source: string,
  effect: Effect.Effect<A, E, R>,
) => effect.pipe(Effect.match({
  onFailure: (error): ReadonlyArray<string> => [`${source}: ${error.message}`],
  onSuccess: (): ReadonlyArray<string> => [],
}));

export const checkFrontmatter = Effect.fnUntraced(function*(
  root: string,
): Effect.fn.Return<FrontmatterReport, CheckError, FileSystem.FileSystem | Path.Path> {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const skillsPath = path.join(root, "skills");
  const entries = yield* fs.readDirectoryEntries(skillsPath).pipe(
    Effect.mapError((error) => new CheckError({ message: error.message })),
  );
  const folders = entries.filter((entry) => entry.type === "Directory" && !entry.name.startsWith("."))
    .map((entry) => path.join(skillsPath, entry.name)).sort();
  const metadataErrors = yield* Effect.forEach(folders, Effect.fnUntraced(function*(folder) {
    const entrypoint = path.join(folder, "SKILL.md");
    const frontmatter = yield* diagnostics(entrypoint, readYaml(entrypoint, true).pipe(
      Effect.flatMap(Schema.decodeUnknownEffect(frontmatterSchema(path.basename(folder)), { errors: "all" })),
    ));
    const config = path.join(folder, "agents/openai.yaml");
    const host = yield* diagnostics(config, readYaml(config).pipe(
      Effect.flatMap(Schema.decodeUnknownEffect(HostPolicy, { errors: "all" })),
    ));
    return [...frontmatter, ...host];
  }));
  return {
    skills: folders.length,
    errors: [
      ...(folders.length === 0 ? [`${skillsPath}: no skill folders found`] : []),
      ...metadataErrors.flat(),
    ],
  };
});

const command = Effect.gen(function*() {
  const path = yield* Path.Path;
  const script = process.argv[1];
  if (script === undefined) return;
  const scriptUrl = yield* path.toFileUrl(path.resolve(script));
  if (scriptUrl.href !== import.meta.url) return;

  const args = process.argv.slice(2);
  const roots = args.filter((arg) => !arg.startsWith("--"));
  if (args.includes("--help")) {
    console.log("Usage: pnpm run check-frontmatter [repository-root]");
    console.log("Checks skill frontmatter and host invocation policies.");
  } else if (roots.length > 1 || args.some((arg) => arg.startsWith("--"))) {
    console.error("Usage: pnpm run check-frontmatter [repository-root]");
    process.exitCode = 1;
  } else {
    const repositoryPath = yield* path.fromFileUrl(repository);
    yield* checkFrontmatter(path.resolve(roots[0] ?? repositoryPath)).pipe(
      Effect.match({
        onFailure: (error) => {
          console.error(error.message);
          process.exitCode = 1;
        },
        onSuccess: (report) => {
          if (report.errors.length > 0) {
            console.error(report.errors.join("\n"));
            process.exitCode = 1;
          } else {
            console.log(`PASS: ${report.skills} skill frontmatters and host policies`);
          }
        },
      }),
    );
  }
}).pipe(
  Effect.match({
    onFailure: (error) => {
      console.error(error.message);
      process.exitCode = 1;
    },
    onSuccess: () => {},
  }),
  Effect.provide([NodeFileSystem.layer, NodePath.layer]),
);

await Effect.runPromise(command);
