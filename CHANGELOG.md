# @urban/agent-skills

## 1.1.0

### Minor Changes

- [#2](https://github.com/urban/agent-skills/pull/2) [`97a51ad`](https://github.com/urban/agent-skills/commit/97a51adf02001069004fa8107bd5ff5837c27206) Thanks [@urban](https://github.com/urban)! - Add How, Why, and Teach skills for read-only application exploration, design rationale investigation, and conversational learning with progressive diagrams.

- [#2](https://github.com/urban/agent-skills/pull/2) [`225994d`](https://github.com/urban/agent-skills/commit/225994d41a85fd9afdd0b5f03785e07429732503) Thanks [@urban](https://github.com/urban)! - Add the explicit-only Writing with Agents skill for developing notes and drafts through outlining and note refactoring, with guidance on atomicity, plain language informed by ISO 24495-1:2023, and progressive disclosure for executive briefs and business proposals while preserving meaning and voice.

### Patch Changes

- [#2](https://github.com/urban/agent-skills/pull/2) [`00a06b1`](https://github.com/urban/agent-skills/commit/00a06b16c70d59e68ce4254cb52531ee506ddb0a) Thanks [@urban](https://github.com/urban)! - Clarify supported primitives, derived specializations, and composition laws in Layers All the Way Down. Require full reading of shared principle entrypoints in Work Mode and Architecture while keeping supporting resources conditional.

- [#2](https://github.com/urban/agent-skills/pull/2) [`9291f0f`](https://github.com/urban/agent-skills/commit/9291f0faf5871934c38a244846fabc03fcf43886) Thanks [@urban](https://github.com/urban)! - Document the project's inspirations in the README.

- [#2](https://github.com/urban/agent-skills/pull/2) [`a9dc1fa`](https://github.com/urban/agent-skills/commit/a9dc1fada9623eab858a1355a5345304c2ba573e) Thanks [@urban](https://github.com/urban)! - Add Changesets release automation with version pull requests, a changelog, and GitHub releases. Use pnpm for dependency management and keep the pack's VERSION file synchronized with package.json.

  Add separate CI checks for skill frontmatter and authoring rules, including explicit activation metadata and portable local links.

  Validate frontmatter with a TypeScript check-frontmatter script using Effect Schema and YAML, executed directly by Node.js with type stripping.
