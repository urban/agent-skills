# Releases

The whole skill pack has one version. `package.json` is the source of truth;
`VERSION` stays synchronized by `pnpm run version`. Dependencies are locked in
`pnpm-lock.yaml`.
The starting version is `1.0.0`, matching the existing `v1.0.0` tag.
The package is private; releases are Git tags and GitHub releases.

## Record a change

Use Node.js 22.6 or newer and the pnpm version pinned in `package.json`, then run:

```sh
pnpm install --frozen-lockfile
pnpm run changeset
```

Select `@urban/agent-skills`, choose a bump, and write a user-facing summary:

- **patch**: corrections or compatible refinements to existing guidance.
- **minor**: new skills or compatible capabilities.
- **major**: removals or changes that require users to adapt their workflows.

Commit the generated `.changeset/*.md` file with the change. Documentation or
tooling changes that do not affect users can omit a changeset. Use
`pnpm run changeset status` to preview pending releases.

## Ship a release

1. Merge changes and their changesets into `main`.
2. The release workflow creates or updates a `chore: version skills` pull request.
   It consumes the changesets, bumps the version, and generates `CHANGELOG.md`
   with GitHub commit and pull request links.
3. Review and merge that pull request when ready. The next workflow run creates
   a `v<version>` tag and a GitHub release containing the changelog entry.

The workflow runs on `main`; work on `next` starts this process when merged into
`main`. It uses the repository's built-in `GITHUB_TOKEN`. In GitHub repository
settings, under **Actions → General → Workflow permissions**, enable
**Allow GitHub Actions to create and approve pull requests**. Repository or
organization rules must also permit the release branch and pull request.

For manual version preparation, run `pnpm run version` with an appropriate
`GITHUB_TOKEN` set in your environment. The GitHub changelog
generator needs authentication. Commit all generated changes together; the
release workflow handles tagging and GitHub release creation after merging.

This setup follows [Matt Pocock's release workflow](https://github.com/mattpocock/skills/blob/main/.github/workflows/release.yml).
See the [Changesets v2 documentation](https://github.com/changesets/changesets/tree/%40changesets%2Fcli%402.30.0/docs)
for other commands.
