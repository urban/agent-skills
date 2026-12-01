import { Effect, FileSystem, Path, PlatformError, Schema } from "effect";
import { NodeFileSystem, NodePath } from "@effect/platform-node";

class LinkCheckError extends Schema.TaggedError<LinkCheckError>()("LinkCheckError", {
  message: Schema.String,
}) {}

const fileSystemError = (error: PlatformError.PlatformError) => new LinkCheckError({ message: error.message });

const prose = (text: string) => {
  let fence = "";
  return text.split(/\r?\n/).filter((line) => {
    const marker = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
    if (marker !== null) {
      if (fence === "") fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length && marker[2].trim() === "") fence = "";
      return false;
    }
    return fence === "";
  });
};

const anchors = (text: string) => {
  const counts = new Map<string, number>();
  return new Set(prose(text).flatMap((line) => {
    const heading = /^#{1,6}\s+(.+?)(?:\s+#+)?$/.exec(line)?.[1];
    if (heading === undefined) return [];
    const slug = heading.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").toLowerCase()
      .replace(/[^\p{L}\p{N}_\- ]/gu, "").replaceAll(" ", "-");
    const count = counts.get(slug) ?? 0;
    counts.set(slug, count + 1);
    return [count === 0 ? slug : `${slug}-${count}`];
  }));
};

const markdownFiles = Effect.fnUntraced(function*(
  directory: string,
): Effect.fn.Return<ReadonlyArray<string>, PlatformError.PlatformError, FileSystem.FileSystem | Path.Path> {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const info = yield* fs.stat(directory);
  if (info.type !== "Directory") return path.extname(directory) === ".md" ? [directory] : [];
  const entries = yield* fs.readDirectoryEntries(directory);
  const nested = yield* Effect.forEach(entries.filter((entry) => entry.type !== "SymbolicLink"),
    (entry) => markdownFiles(path.join(directory, entry.name)));
  return nested.flat();
});

const checkDocument = Effect.fnUntraced(function*(source: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const text = yield* fs.readFileString(source).pipe(Effect.mapError(fileSystemError));
  const rawLinks = prose(text).flatMap((line) => [...line.matchAll(
    /!?\[[^\]]*\]\((<[^>]+>|[^\s)]+)(?:\s+"[^"]*")?\)/g,
  )].map((match) => match[1].replace(/^<|>$/g, "")));
  const checks = yield* Effect.forEach(rawLinks, Effect.fnUntraced(function*(raw) {
    if (/^file:/i.test(raw)) return { links: 1, errors: [`${source}: local link must be relative: ${raw}`] };
    if (/^[a-z][a-z\d+.-]*:/i.test(raw) || raw.startsWith("//")) return { links: 0, errors: [] };
    const result = yield* Effect.try({
      try: () => {
        const [location, fragment] = raw.split("#", 2);
        return { path: decodeURIComponent(location.split("?", 1)[0]), fragment: fragment === undefined ? undefined : decodeURIComponent(fragment) };
      },
      catch: () => new LinkCheckError({ message: `${source}: malformed link ${raw}` }),
    });
    if (path.isAbsolute(result.path) || /^[A-Za-z]:[\\/]/.test(result.path) || result.path.startsWith("~")) {
      return { links: 1, errors: [`${source}: local link must be relative: ${raw}`] };
    }
    const target = result.path === "" ? source : path.resolve(path.dirname(source), result.path);
    const exists = yield* fs.stat(target).pipe(
      Effect.as(true),
      Effect.catchTag("PlatformError", (error) => error.reason._tag === "NotFound"
        ? Effect.succeed(false)
        : Effect.fail(fileSystemError(error))),
    );
    if (!exists) return { links: 1, errors: [`${source}: missing path ${raw}`] };
    if (result.fragment && [".md", ".markdown"].includes(path.extname(target).toLowerCase())) {
      const targetText = yield* fs.readFileString(target).pipe(Effect.mapError(fileSystemError));
      if (!anchors(targetText).has(result.fragment)) return { links: 1, errors: [`${source}: missing heading ${raw}`] };
    }
    return { links: 1, errors: [] };
  }));
  return { links: checks.reduce((sum, check) => sum + check.links, 0), errors: checks.flatMap((check) => check.errors) };
});

export const checkLinks = Effect.fnUntraced(function*(root: string) {
  const path = yield* Path.Path;
  const inputs = ["AGENTS.md", "README.md", "docs", "skills"].map((name) => path.join(root, name));
  const discovered = yield* Effect.forEach(inputs, (input) => markdownFiles(input).pipe(
    Effect.catchTag("PlatformError", (error) => error.reason._tag === "NotFound"
      ? Effect.succeed([])
      : Effect.fail(fileSystemError(error))),
  ));
  const files = [...new Set(discovered.flat())].sort();
  const checks = yield* Effect.forEach(files, checkDocument);
  return {
    documents: files.length,
    links: checks.reduce((sum, check) => sum + check.links, 0),
    errors: checks.flatMap((check) => check.errors),
  };
});

const repository = new URL("../", import.meta.url);

const command = Effect.gen(function*() {
  const path = yield* Path.Path;
  const script = process.argv[1];
  if (script === undefined) return;
  const scriptUrl = yield* path.toFileUrl(path.resolve(script));
  if (scriptUrl.href !== import.meta.url) return;

  const args = process.argv.slice(2);
  const roots = args.filter((arg) => !arg.startsWith("--"));
  if (args.includes("--help")) {
    console.log("Usage: pnpm run check-markdown-links [repository-root]");
    console.log("Checks portable local Markdown links and heading fragments.");
  } else if (roots.length > 1 || args.some((arg) => arg.startsWith("--"))) {
    console.error("Usage: pnpm run check-markdown-links [repository-root]");
    process.exitCode = 1;
  } else {
    const repositoryPath = yield* path.fromFileUrl(repository);
    // Fail for a nonexistent root instead of reporting a misleading empty pass.
    const root = path.resolve(roots[0] ?? repositoryPath);
    const fs = yield* FileSystem.FileSystem;
    yield* fs.stat(root);
    yield* checkLinks(root).pipe(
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
            console.log(`PASS: ${report.documents} Markdown files, ${report.links} local links/fragments`);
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
