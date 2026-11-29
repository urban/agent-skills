import { assert, it } from "@effect/vitest";
import { Effect } from "effect";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const writeJson = (path, value) => writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);

const fixture = () => Effect.acquireRelease(
  Effect.sync(() => {
    const dir = mkdtempSync(join(tmpdir(), "agent-skills-release-"));
    mkdirSync(join(dir, "scripts"));
    mkdirSync(join(dir, ".changeset"));
    for (const file of ["package.json", "pnpm-lock.yaml", "scripts/sync-version.mjs", ".changeset/config.json"]) {
      copyFileSync(join(root, file), join(dir, file));
    }
    const pkg = readJson(join(dir, "package.json"));
    pkg.version = "1.2.3";
    writeJson(join(dir, "package.json"), pkg);
    writeFileSync(join(dir, "VERSION"), `${pkg.version}\n`);
    writeFileSync(join(dir, ".gitignore"), "node_modules/\n");
    symlinkSync(join(root, "node_modules"), join(dir, "node_modules"), "dir");
    return dir;
  }),
  (dir) => Effect.sync(() => rmSync(dir, { recursive: true, force: true })),
);

const run = (dir, command, args = []) => Effect.sync(() => spawnSync(command, args, {
  cwd: dir,
  encoding: "utf8",
  timeout: 30_000,
  env: {
    ...process.env,
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: "/dev/null",
    GIT_AUTHOR_NAME: "Release test",
    GIT_AUTHOR_EMAIL: "release-test@example.com",
    GIT_COMMITTER_NAME: "Release test",
    GIT_COMMITTER_EMAIL: "release-test@example.com",
  },
}));

const succeeds = (result) => {
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}\n${result.error ?? ""}`);
  return result.stdout;
};

it.effect("version preparation consumes a changeset, synchronizes metadata, and tags a private pack once", () =>
  Effect.gen(function*() {
    const dir = yield* fixture();
    succeeds(yield* run(dir, "git", ["init", "--initial-branch=main"]));
    succeeds(yield* run(dir, "git", ["add", "."]));
    succeeds(yield* run(dir, "git", ["-c", "core.hooksPath=/dev/null", "commit", "-m", "Baseline"]));

    // Leave the changeset uncommitted so the real GitHub changelog generator has
    // no commit metadata to fetch. Versioning and tagging remain entirely local.
    yield* Effect.sync(() => writeFileSync(join(dir, ".changeset", "test-release.md"),
      '---\n"@urban/agent-skills": patch\n---\n\nCorrect skill guidance.\n'));
    const status = succeeds(yield* run(dir, "pnpm", ["run", "changeset", "status"]));
    assert.ok(status.includes("@urban/agent-skills"));
    const lockBefore = readFileSync(join(dir, "pnpm-lock.yaml"), "utf8");
    succeeds(yield* run(dir, "pnpm", ["run", "version"]));
    assert.equal(readJson(join(dir, "package.json")).version, "1.2.4");
    assert.equal(readFileSync(join(dir, "VERSION"), "utf8"), "1.2.4\n");
    assert.equal(readFileSync(join(dir, "pnpm-lock.yaml"), "utf8"), lockBefore);
    assert.match(readFileSync(join(dir, "CHANGELOG.md"), "utf8"), /## 1\.2\.4[\s\S]*Correct skill guidance\./);
    assert.equal(existsSync(join(dir, ".changeset", "test-release.md")), false);
    succeeds(yield* run(dir, "pnpm", ["run", "check-version"]));

    succeeds(yield* run(dir, "git", ["add", "package.json", "pnpm-lock.yaml", "VERSION", "CHANGELOG.md"]));
    succeeds(yield* run(dir, "git", ["-c", "core.hooksPath=/dev/null", "commit", "-m", "Version pack"]));
    assert.match(succeeds(yield* run(dir, "pnpm", ["run", "changeset", "tag"])), /New tag:.*v1\.2\.4/);
    assert.equal(succeeds(yield* run(dir, "git", ["tag", "--list"])).trim(), "v1.2.4");
    assert.doesNotMatch(succeeds(yield* run(dir, "pnpm", ["run", "changeset", "tag"])), /New tag:/);
  }), 120_000);

it.effect("version checks reject VERSION drift and allow synchronization", () =>
  Effect.gen(function*() {
    const dir = yield* fixture();
    succeeds(yield* run(dir, "pnpm", ["run", "check-version"]));
    yield* Effect.sync(() => writeFileSync(join(dir, "VERSION"), "1.0.0\n"));
    assert.equal((yield* run(dir, "pnpm", ["run", "check-version"])).status, 1);
    succeeds(yield* run(dir, process.execPath, [join(dir, "scripts", "sync-version.mjs")]));
    succeeds(yield* run(dir, "pnpm", ["run", "check-version"]));
  }), 60_000);
