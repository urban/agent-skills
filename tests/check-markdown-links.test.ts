import { assert, it } from "@effect/vitest";
import { NodeFileSystem, NodePath } from "@effect/platform-node";
import { Effect } from "effect";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { checkLinks } from "../scripts/check-markdown-links.ts";

const script = fileURLToPath(new URL("../scripts/check-markdown-links.ts", import.meta.url));
// CLI tests include Node startup and may launch several subprocesses.
const cliTestTimeout = 30_000;
const fixture = () => Effect.acquireRelease(
  Effect.sync(() => {
    const root = mkdtempSync(join(tmpdir(), "skill-markdown-links-"));
    const skill = join(root, "skills/example");
    mkdirSync(skill, { recursive: true });
    const entrypoint = join(skill, "SKILL.md");
    writeFileSync(entrypoint, "# Example\n");
    return { root, skill, entrypoint };
  }),
  ({ root }) => Effect.sync(() => rmSync(root, { recursive: true, force: true })),
);

const check = (root: string) => checkLinks(root).pipe(
  Effect.provide([NodeFileSystem.layer, NodePath.layer]),
);

const cli = (root: string, ...args: ReadonlyArray<string>) => spawnSync(
  process.execPath, ["--experimental-strip-types", script, root, ...args],
  { encoding: "utf8", timeout: 30_000 },
);

it.effect("link checking is independent of skill metadata and host configuration", () =>
  Effect.gen(function*() {
    const { root, entrypoint } = yield* fixture();
    writeFileSync(entrypoint, "---\nname: [\n---\n# Example\n");
    assert.deepStrictEqual((yield* check(root)).errors, []);
    const result = cli(root);
    assert.strictEqual(result.status, 0, result.stderr);
    assert.match(result.stdout, /PASS: 1 Markdown files, 0 local links/);
    writeFileSync(entrypoint, "[Missing](missing.md)\n");
    const failure = cli(root);
    assert.strictEqual(failure.status, 1);
    assert.match(failure.stderr, /missing path/);
  }), cliTestTimeout);

it.effect("portable sibling links survive pack relocation and encoded heading links work", () =>
  Effect.gen(function*() {
    const { root, skill, entrypoint } = yield* fixture();
    const sibling = join(root, "skills/companion");
    cpSync(skill, sibling, { recursive: true });
    writeFileSync(join(skill, "target file.md"), "# Target\n## State\n## State\n");
    writeFileSync(entrypoint, "# Example\n[Companion](../companion/SKILL.md#example)\n[State](target%20file.md#state-1)\n");
    assert.deepStrictEqual((yield* check(root)).errors, []);
    const relocated = join(root, "another-project/installed-pack");
    cpSync(join(root, "skills"), join(relocated, "skills"), { recursive: true });
    assert.deepStrictEqual((yield* check(relocated)).errors, []);
    rmSync(join(sibling, "SKILL.md"));
    assert.ok((yield* check(root)).errors.some((error) => error.includes("missing path")));
  }));

it.effect("reports missing headings and nonportable or malformed links", () =>
  Effect.gen(function*() {
    const { root, skill, entrypoint } = yield* fixture();
    const target = join(skill, "target.md");
    writeFileSync(target, "# Target\n");
    for (const link of [target, pathToFileURL(target).href, "~/target.md", "target.md#missing", "%ZZ.md"]) {
      writeFileSync(entrypoint, `[Target](${link})\n`);
      const result = cli(root);
      assert.strictEqual(result.status, 1, `${link}: ${result.stdout}`);
      assert.match(result.stderr, /relative|missing heading|malformed link/);
    }
  }), cliTestTimeout);

it.effect("scans repository documentation as well as nested skill Markdown", () =>
  Effect.gen(function*() {
    const { root, skill } = yield* fixture();
    mkdirSync(join(root, "docs"));
    mkdirSync(join(skill, "references"));
    for (const file of ["AGENTS.md", "README.md", "docs/guide.md", "skills/example/references/detail.md"]) {
      writeFileSync(join(root, file), "[Missing](missing.md)\n");
    }
    const report = yield* check(root);
    assert.strictEqual(report.documents, 5);
    assert.strictEqual(report.errors.length, 4);
  }));

it.effect("external links and fenced examples do not create false positives", () =>
  Effect.gen(function*() {
    const { root, entrypoint } = yield* fixture();
    writeFileSync(entrypoint, "[Web](https://example.com/missing)\n" +
      "```markdown\n[Example](missing.md)\n```\n~~~markdown\n[Example](missing.md)\n~~~\n");
    assert.deepStrictEqual((yield* check(root)).errors, []);
  }));

it.effect("CLI rejects unknown options and nonexistent repositories", () =>
  Effect.gen(function*() {
    const { root } = yield* fixture();
    assert.strictEqual(cli(root, "--typo").status, 1);
    assert.strictEqual(cli(root, "--all").status, 1);
    assert.strictEqual(cli(join(root, "missing")).status, 1);
  }), cliTestTimeout);
