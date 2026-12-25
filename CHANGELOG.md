# @urban/agent-skills

## 1.5.0

### Minor Changes

- [#18](https://github.com/urban/agent-skills/pull/18) [`93551d5`](https://github.com/urban/agent-skills/commit/93551d534540c389c06f788503ac7d864c59a4c6) Thanks [@urban](https://github.com/urban)! - Add Formal Verification for bounded model checking and implementation checks. Interface First can now check statecharts before coding. Work Mode carries counterexamples into planning, implementation and review, with examples for TLA-TS and Effect v4 property testing. Both workflows briefly explain why they use or skip each method.

### Patch Changes

- [#20](https://github.com/urban/agent-skills/pull/20) [`2276857`](https://github.com/urban/agent-skills/commit/227685761a288a81145bf7f10643b6013135b243) Thanks [@urban](https://github.com/urban)! - Interface First checks the running UI when you ask whether its behavior matches an accepted statechart. You can still design a flow before the UI exists.

- [#20](https://github.com/urban/agent-skills/pull/20) [`d7e305f`](https://github.com/urban/agent-skills/commit/d7e305f5a9d755583249544b627e4bd4c213af65) Thanks [@urban](https://github.com/urban)! - The Effect example now tests that switching documents clears the previous preview immediately. The walkthrough shows how to reproduce that failure and a stale reply appearing after a later selection.

- [#18](https://github.com/urban/agent-skills/pull/18) [`343d0c1`](https://github.com/urban/agent-skills/commit/343d0c184962ede411ca635757a7432ce954061b) Thanks [@urban](https://github.com/urban)! - Autopilot shows pending human decisions at the agreed checkpoint, with task IDs, exact comparisons, evidence and gaps. If a revision changes a decision, it brings back just that question.

- [#18](https://github.com/urban/agent-skills/pull/18) [`84625bf`](https://github.com/urban/agent-skills/commit/84625bfe8e8005a31ee9364bdfd0421c77143deb) Thanks [@urban](https://github.com/urban)! - Work Mode checks the actual diff against the planned decisions. PR descriptions show where to start reading and which checks cover each change, even when several decisions share a single PR. You can request a local description without publishing.

- [#18](https://github.com/urban/agent-skills/pull/18) [`eb47d46`](https://github.com/urban/agent-skills/commit/eb47d46b5cd46899f9fbd27edf0406a3db55e08c) Thanks [@urban](https://github.com/urban)! - Work Mode frames each slice around one question a reviewer can answer from the change and its evidence. Independent decisions can be reviewed separately while a fix stays with its callers and regression checks.

- [#18](https://github.com/urban/agent-skills/pull/18) [`dbb8513`](https://github.com/urban/agent-skills/commit/dbb85136c4a78c7202a2b9f485008a338b09703d) Thanks [@urban](https://github.com/urban)! - Work Mode gardens the affected capability on every implementation slice. It revisits tests when guarantees change, removes unused code and dependencies, and checks that the remaining safeguards still catch consequential failures. Reviews flag the same opportunities. For stateful behavior, agents can check an existing state machine directly before building a separate model.

## 1.4.2

### Patch Changes

- [#16](https://github.com/urban/agent-skills/pull/16) [`09d4f99`](https://github.com/urban/agent-skills/commit/09d4f99d46b1a25d52195320444f48ec1ca53825) Thanks [@urban](https://github.com/urban)! - Vision now saves the accepted vision only to `VISION.md` in the project root. It updates the existing file or creates it if missing.

- [#16](https://github.com/urban/agent-skills/pull/16) [`0123f55`](https://github.com/urban/agent-skills/commit/0123f55a472356236b40e5ddada11aa2581af32b) Thanks [@urban](https://github.com/urban)! - Work Mode integrates verified changes locally into your starting branch unless you name another one. Each Autopilot implementer gets a dedicated Git worktree. Ordinary work stays in place unless you request a worktree or edits could overlap.

## 1.4.1

### Patch Changes

- [#14](https://github.com/urban/agent-skills/pull/14) [`d0bae87`](https://github.com/urban/agent-skills/commit/d0bae87b9ca3af36ed5be3835556f16c79ea9583) Thanks [@urban](https://github.com/urban)! - Work Mode’s Brainstorming playbook now groups independent questions into small batches. It asks pivotal questions on their own and adapts follow-ups to details you’ve already shared.

  The repository now pins pnpm 12.29.0 for contributors.

## 1.4.0

### Minor Changes

- [#11](https://github.com/urban/agent-skills/pull/11) [`b1c6aaa`](https://github.com/urban/agent-skills/commit/b1c6aaa42e60bb37a2977868d483c3f2a77e71e4) Thanks [@urban](https://github.com/urban)! - Work Mode now matches delegated tasks to Codex models and reasoning levels. Choose Economy, Balanced or Thorough for the whole run or for specific assignments, and request a separate routing assessment for uncertain work.

## 1.3.1

### Patch Changes

- [#9](https://github.com/urban/agent-skills/pull/9) [`fdc5854`](https://github.com/urban/agent-skills/commit/fdc58543d3b36dde4f39edab4403e2041a1cec2b) Thanks [@urban](https://github.com/urban)! - Work Mode’s Prototyping playbook now lives at `skills/work-mode/playbooks/prototyping.md`. Update any direct links to `bounded-prototyping.md`. Experiments retain the same scope and effort limits. The README now groups playbooks by task and explains how Work Mode uses shared principles and specialist skills.

## 1.3.0

### Minor Changes

- [#8](https://github.com/urban/agent-skills/pull/8) [`be89c86`](https://github.com/urban/agent-skills/commit/be89c86cafbf88ef4fe89fe7ffe74fa7758537b3) Thanks [@urban](https://github.com/urban)! - Add Design for Feedback to the shared principles used by Work Mode and Architecture. It helps agents choose evidence that can reveal a mistake and assess whether a safeguard improves later work.

- [#8](https://github.com/urban/agent-skills/pull/8) [`22bdd05`](https://github.com/urban/agent-skills/commit/22bdd05cc0f9c996ff15efb98e7faaf5520524d4) Thanks [@urban](https://github.com/urban)! - Retrospective can resume from earlier coverage and correlate available conversations, Git history, reviews and checks. It distinguishes repeated reports from new occurrences and identifies gaps without keeping a separate log.

- [#8](https://github.com/urban/agent-skills/pull/8) [`2540cf2`](https://github.com/urban/agent-skills/commit/2540cf2dabf2d1dcbad85327dbd4d42e92937ea8) Thanks [@urban](https://github.com/urban)! - Work Mode now reflects on completed or blocked development work using evidence already in the session. Autopilot consolidates observations once per slice. Request a comprehensive retrospective for a wider investigation and ranked improvements.

- [#8](https://github.com/urban/agent-skills/pull/8) [`f58483d`](https://github.com/urban/agent-skills/commit/f58483db6cf02be0da699a45768c2db01d3a701e) Thanks [@urban](https://github.com/urban)! - Run a periodic project or process retrospective manually or from a separately configured host. Each run can recover previous coverage, revisit missed intervals and reconcile repeated findings without creating a separate log.

- [#8](https://github.com/urban/agent-skills/pull/8) [`c723505`](https://github.com/urban/agent-skills/commit/c723505ad3df21c06110c3e3853ec40605440d22) Thanks [@urban](https://github.com/urban)! - Add Preserve Optionality as a shared development principle. It helps agents decide which commitments to share and which choices to keep local so future changes stay manageable.

- [#8](https://github.com/urban/agent-skills/pull/8) [`2c2c225`](https://github.com/urban/agent-skills/commit/2c2c2258976e8ff394950ab26bf641d1597f403a) Thanks [@urban](https://github.com/urban)! - Use a project retrospective to investigate recurring issues across sessions or a process retrospective to compare authorized projects. Both preserve deliberate exceptions and qualify findings when history is incomplete.

- [#8](https://github.com/urban/agent-skills/pull/8) [`ba61076`](https://github.com/urban/agent-skills/commit/ba610767a8baa6bbf63c9126530f29dbedad2b8c) Thanks [@urban](https://github.com/urban)! - Retrospective can assess whether a change helped by comparing opportunities, useful catches, missed errors and interference with valid work. Work Mode preserves the intent and evidence needed to revisit process changes.

- [#8](https://github.com/urban/agent-skills/pull/8) [`928a8a9`](https://github.com/urban/agent-skills/commit/928a8a90f186ecc3cc0fd07c944b7d84dfbfe5b4) Thanks [@urban](https://github.com/urban)! - Retrospective can compare current guidance with a shorter alternative using failure cases and legitimate exceptions. It identifies which protections to keep and what evidence would justify removing a step.

- [#6](https://github.com/urban/agent-skills/pull/6) [`846c30b`](https://github.com/urban/agent-skills/commit/846c30bcb2cc9f88b2a7146e513fa9c46157ed26) Thanks [@urban](https://github.com/urban)! - Add two Work Mode playbooks. Simplify Tests runs after focused checks pass and before final verification when test evidence changes. It removes redundant tests and keeps focused regression coverage. Hill Climb is an opt-in loop for bounded refactoring that accepts improvements against a baseline while checking existing behavior.

- [#8](https://github.com/urban/agent-skills/pull/8) [`032f2d3`](https://github.com/urban/agent-skills/commit/032f2d39aeaa2438b06ed1b2537165836f91d550) Thanks [@urban](https://github.com/urban)! - Add Change Review and Reconciliation to Work Mode. Autopilot reuses independent review for each slice. Execution separates author verification, optional human feedback and authorized integration. Retrospective connects recurring failures across runs to preventive checks and improvements to guidance.

### Patch Changes

- [#8](https://github.com/urban/agent-skills/pull/8) [`a5770f5`](https://github.com/urban/agent-skills/commit/a5770f59749ea2c39594393cbf3d984dabb4b1e9) Thanks [@urban](https://github.com/urban)! - Work Mode now groups authorized commits by coherent outcomes and preserves decisions a future maintainer cannot infer from the diff. Routine corrections can still use a title alone.

- [#8](https://github.com/urban/agent-skills/pull/8) [`7820383`](https://github.com/urban/agent-skills/commit/78203832e1f05f010e688cb43fe28f7fbc5c1a47) Thanks [@urban](https://github.com/urban)! - Work Mode explains consequential departures from a playbook. The short retrospective uses that evidence to distinguish a safeguard that missed a problem from one the agent never reached.

- [#8](https://github.com/urban/agent-skills/pull/8) [`1bcb639`](https://github.com/urban/agent-skills/commit/1bcb6390c5f5ead39b51241258a6eea2f4b8e69c) Thanks [@urban](https://github.com/urban)! - Work Mode checks for overlapping edits before implementation, isolates competing writes where practical and verifies the combined result. Independent changes can stay in the existing checkout.

- [#6](https://github.com/urban/agent-skills/pull/6) [`ba40bb2`](https://github.com/urban/agent-skills/commit/ba40bb27a995a370ea8e210d8826297e6f5daab7) Thanks [@urban](https://github.com/urban)! - Use an objective voice for project documentation in Writing with Agents. Vision now applies this guidance to drafts and revisions, keeping the reasons and limits behind decisions without repeatedly naming the owner.

- [#8](https://github.com/urban/agent-skills/pull/8) [`d897311`](https://github.com/urban/agent-skills/commit/d897311bcfa87762ec434829e5762585b0367f7c) Thanks [@urban](https://github.com/urban)! - Remove obsolete guidance for maintaining a separate failure log. Retrospective uses existing development history to identify recurring problems.

- [#8](https://github.com/urban/agent-skills/pull/8) [`3d06cd6`](https://github.com/urban/agent-skills/commit/3d06cd6aa6499a99ee1efe6d21a5b43368e9bed4) Thanks [@urban](https://github.com/urban)! - Retrospective distinguishes missing evidence from a skipped step or a safeguard that failed. Work Mode keeps routine retrospectives quiet and ties useful lessons to ordinary updates.

- [#8](https://github.com/urban/agent-skills/pull/8) [`f2ffdc4`](https://github.com/urban/agent-skills/commit/f2ffdc4b5ab24245b1a7daa774a1dd8b71d53bc6) Thanks [@urban](https://github.com/urban)! - Work Mode now identifies the guidance that shaped a decision and preserves important corrections, review outcomes and verification evidence in ordinary session updates and handoffs.

- [#8](https://github.com/urban/agent-skills/pull/8) [`b181ffc`](https://github.com/urban/agent-skills/commit/b181ffc73d5fafe13b926c441c01daa12e895fc7) Thanks [@urban](https://github.com/urban)! - Why can trace a design choice through commit bodies, session corrections and later revisions. A project retrospective can use it to resolve disputed intent while keeping proposals, adopted decisions and observed effects distinct.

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
