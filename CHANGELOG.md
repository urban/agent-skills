# @urban/agent-skills

## 1.2.0

### Minor Changes

- [#4](https://github.com/urban/agent-skills/pull/4) [`408dd2b`](https://github.com/urban/agent-skills/commit/408dd2b18ec4a04f6523ae4a93840468045443d2) Thanks [@urban](https://github.com/urban)! - Add a bounded, high-level Research skill for prior art, terminology discovery, and cited findings that support decisions. Connect it to Work Mode with a research routing playbook and concise batched intake, keeping codebase mechanics and historical rationale with How and Why.

- [#4](https://github.com/urban/agent-skills/pull/4) [`1c79ae0`](https://github.com/urban/agent-skills/commit/1c79ae0d4f0ea4ca4e803a4dcda7b5a3c41418d5) Thanks [@urban](https://github.com/urban)! - Add an Open PRs playbook to Work Mode for requested single or stacked GitHub PRs, including branch preparation, incremental bases, concise review packages and actual verification evidence. Opening ends after the PRs are correctly opened, without monitoring or merging.

- [#4](https://github.com/urban/agent-skills/pull/4) [`e907332`](https://github.com/urban/agent-skills/commit/e9073326df74634baf853afff2edb55049f95cab) Thanks [@urban](https://github.com/urban)! - Add an explicitly selected Work Mode playbook for successive implementation, independent slice review, bounded repair and verified local integration. Keep dependent work gated on accepted revisions and preserve separate PR-opening, monitoring and shipping boundaries.

### Patch Changes

- [#4](https://github.com/urban/agent-skills/pull/4) [`a896f9d`](https://github.com/urban/agent-skills/commit/a896f9d3a6d8fcd29f2e05642d3c9f68d56f11dc) Thanks [@urban](https://github.com/urban)! - Apply Correctness by Construction to consequential state transitions, effects, and ownership decisions. Keep routine test suites small and fast by checking distinct guarantees through real production capabilities and reusing existing evidence.

- [#4](https://github.com/urban/agent-skills/pull/4) [`40c1291`](https://github.com/urban/agent-skills/commit/40c12912f341641169e7a3fd77a78d5c26e30aa9) Thanks [@urban](https://github.com/urban)! - Refine testing guidance around small, complementary suites, compiler and dependency guarantees, permanent-test retention, and bounded property-based testing. Apply the shared policy in Work Mode execution/review and TDD, with Effect-specific layer isolation and property-result handling.

- [#4](https://github.com/urban/agent-skills/pull/4) [`5797b07`](https://github.com/urban/agent-skills/commit/5797b07bd600734d4760a8233628dc16c1e9b977) Thanks [@urban](https://github.com/urban)! - Strengthen codebase reviews with indirect-consumer tracing, explicit safety assumptions and focused evidence for consequential behavioral claims, while preserving review scope and distinguishing findings from merge readiness.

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
