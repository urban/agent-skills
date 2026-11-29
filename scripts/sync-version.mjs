import { Effect, FileSystem, Path, Schema } from "effect";
import { NodeFileSystem, NodePath } from "@effect/platform-node";

const Package = Schema.Struct({ version: Schema.String });

const program = Effect.gen(function*() {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const root = yield* path.fromFileUrl(new URL("../", import.meta.url));
  const packageText = yield* fs.readFileString(path.join(root, "package.json"));
  const packageData = yield* Effect.try({
    try: () => JSON.parse(packageText),
    catch: (cause) => new Error(String(cause)),
  });
  const { version } = yield* Schema.decodeUnknownEffect(Package)(packageData);
  const versionFile = path.join(root, "VERSION");

  if (process.argv.includes("--check")) {
    const currentVersion = yield* fs.readFileString(versionFile);
    if (currentVersion !== `${version}\n`) {
      console.error("Version files differ. Run pnpm run version to synchronize them.");
      process.exitCode = 1;
    }
  }
  else yield* fs.writeFileString(versionFile, `${version}\n`);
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

await Effect.runPromise(program);
