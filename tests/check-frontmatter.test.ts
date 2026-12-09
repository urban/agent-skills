import { assert, it } from "@effect/vitest";
import { NodeServices } from "@effect/platform-node";
import { Effect, FileSystem, Path, Stream } from "effect";
import { ChildProcess, ChildProcessSpawner } from "effect/process";
import { checkFrontmatter } from "../scripts/check-frontmatter.ts";

const valid = "---\nname: example\ndescription: A focused example.\ndisable-model-invocation: true\n---\n# Example\n";
const platform = NodeServices.layer;
// CLI tests include Node startup and may launch several subprocesses.
const cliTestTimeout = 30_000;

const fixture = () => Effect.acquireRelease(
  Effect.gen(function*() {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const root = yield* fs.makeTempDirectory({ prefix: "skill-frontmatter-" });
    const skill = path.join(root, "skills", "example");
    yield* fs.makeDirectory(path.join(skill, "agents"), { recursive: true });
    yield* fs.writeFileString(path.join(skill, "SKILL.md"), valid);
    yield* fs.writeFileString(path.join(skill, "agents", "openai.yaml"), "policy:\n  allow_implicit_invocation: false\n");
    return {
      root,
      skill,
      entrypoint: path.join(skill, "SKILL.md"),
      config: path.join(skill, "agents", "openai.yaml"),
    };
  }),
  ({ root }) => Effect.gen(function*() {
    const fs = yield* FileSystem.FileSystem;
    yield* fs.remove(root, { recursive: true, force: true }).pipe(Effect.ignore);
  }),
);

const check = (root: string) => checkFrontmatter(root);

const cli = (root: string, ...args: ReadonlyArray<string>) => Effect.gen(function*() {
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const script = yield* path.fromFileUrl(new URL("../scripts/check-frontmatter.ts", import.meta.url));
  const handle = yield* spawner.spawn(ChildProcess.make(process.execPath, ["--experimental-strip-types", script, root, ...args]));
  const [stdout, stderr, status] = yield* Effect.all([
    Stream.runCollect(Stream.decodeText(handle.stdout)).pipe(Effect.map((chunks) => chunks.join(""))),
    Stream.runCollect(Stream.decodeText(handle.stderr)).pipe(Effect.map((chunks) => chunks.join(""))),
    handle.exitCode,
  ], { concurrency: "unbounded" });
  return { status, stdout, stderr };
});

it.effect("Effect YAML and Schema accept valid extended metadata and folded descriptions", () =>
  Effect.gen(function*() {
    const fs = yield* FileSystem.FileSystem;
    const { root, entrypoint } = yield* fixture();
    yield* fs.writeFileString(entrypoint, valid.replace("description: A focused example.", "description: >\n  A focused\n  example.")
      .replace("---\n#", "paths: [\"**/*.ts\", \"**/*.tsx\"]\nmetadata:\n  author: Example Author\n---\n#"));
    assert.deepStrictEqual((yield* check(root)).errors, []);
    const result = yield* cli(root);
    assert.strictEqual(result.status, 0, result.stderr);
    assert.match(result.stdout, /PASS: 1 skill/);
  }).pipe(Effect.provide(platform)), cliTestTimeout);

it.effect("frontmatter rejects malformed YAML, duplicate keys, missing fields and non-mappings", () =>
  Effect.gen(function*() {
    const fs = yield* FileSystem.FileSystem;
    const { root, entrypoint } = yield* fixture();
    for (const text of [
      "# Missing frontmatter\n",
      "---\nname: [\n---\n",
      "---\nname: example\nname: other\n---\n",
      "---\n- example\n---\n",
      "---\nname: example\ndisable-model-invocation: true\n---\n",
    ]) {
      yield* fs.writeFileString(entrypoint, text);
      assert.ok((yield* check(root)).errors.length > 0, text);
    }
    const result = yield* cli(root);
    assert.strictEqual(result.status, 1);
    assert.match(result.stderr, /SKILL\.md/);
  }).pipe(Effect.provide(platform)), cliTestTimeout);

it.effect("schemas enforce matching names, nonblank descriptions and actual boolean policies", () =>
  Effect.gen(function*() {
    const fs = yield* FileSystem.FileSystem;
    const { root, entrypoint, config } = yield* fixture();
    for (const text of [
      valid.replace("name: example", "name: other"),
      valid.replace("description: A focused example.", 'description: "   "'),
      valid.replace(": true", ': "true"'),
      valid.replace(": true", ": false"),
    ]) {
      yield* fs.writeFileString(entrypoint, text);
      assert.ok((yield* check(root)).errors.length > 0, text);
    }
    yield* fs.writeFileString(entrypoint, valid);
    for (const value of ["true", '"false"']) {
      yield* fs.writeFileString(config, `policy:\n  allow_implicit_invocation: ${value}\n`);
      assert.ok((yield* check(root)).errors.length > 0, value);
    }
    yield* fs.writeFileString(config, "policy: {}\npolicy:\n  allow_implicit_invocation: false\n");
    assert.ok((yield* check(root)).errors.length > 0);
  }).pipe(Effect.provide(platform)));

it.effect("metadata checks require host config but ignore Markdown links", () =>
  Effect.gen(function*() {
    const fs = yield* FileSystem.FileSystem;
    const { root, entrypoint, config } = yield* fixture();
    yield* fs.writeFileString(entrypoint, `${valid}[Missing](missing.md)\n`);
    assert.deepStrictEqual((yield* check(root)).errors, []);
    assert.strictEqual((yield* cli(root)).status, 0);
    yield* fs.remove(config);
    const result = yield* cli(root);
    assert.strictEqual(result.status, 1);
    assert.match(result.stderr, /openai\.yaml/);
    assert.notMatch(result.stderr, /missing path/);
  }).pipe(Effect.provide(platform)), cliTestTimeout);

it.effect("an empty pack and a missing entrypoint fail rather than silently passing", () =>
  Effect.gen(function*() {
    const fs = yield* FileSystem.FileSystem;
    const { root, entrypoint, skill } = yield* fixture();
    yield* fs.remove(entrypoint);
    assert.ok((yield* check(root)).errors.length > 0);
    yield* fs.remove(skill, { recursive: true });
    assert.ok((yield* check(root)).errors.length > 0);
  }).pipe(Effect.provide(platform)));

it.effect("CLI rejects unknown options and nonexistent repositories with a failing exit code", () =>
  Effect.gen(function*() {
    const path = yield* Path.Path;
    const { root } = yield* fixture();
    assert.strictEqual((yield* cli(root, "--typo")).status, 1);
    assert.strictEqual((yield* cli(root, "--all")).status, 1);
    assert.strictEqual((yield* cli(path.join(root, "missing"))).status, 1);
  }).pipe(Effect.provide(platform)), cliTestTimeout);
