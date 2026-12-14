# Agent skills

A library of reusable instructions for working with coding agents, built around **principled development** and **repeatable workflows**. Principles capture the judgment you want an agent to apply; playbooks describe how to carry recurring work through to a useful, verified result.

## Development principles

**Principles guide decisions.** A useful principle explains a concrete tradeoff, when it applies, and where its limits are. It gives an agent a basis for judgment when the next step is not prescribed. For example:

- [Reuse before reinventing](skills/principle-reuse-before-reinventing/SKILL.md): inspect and exercise existing capabilities before adding another implementation; explain the unmet requirement when something new is justified.
- [Layers all the way down](skills/principle-layers-all-the-way-down/SKILL.md): build useful specializations from supported primitives with explicit composition semantics and laws.
- [Preserve optionality](skills/principle-preserve-optionality/SKILL.md) by sharing authoritative rules and keeping independent choices easy to change. Weigh the cost of keeping an option open against the work of changing direction later.
- [Design for feedback](skills/principle-design-for-feedback/SKILL.md) by choosing evidence that exposes mistakes, preserving why decisions were made and checking whether changes to the process help.
- [Correctness by construction](skills/principle-correctness-by-construction/SKILL.md): design states and transitions to preserve domain rules, and enforce each rule where it can be broken.
- [Type system discipline](skills/principle-type-system-discipline/SKILL.md): represent valid states explicitly and let the compiler reject invalid combinations.
- [Test capabilities](skills/principle-test-capabilities/SKILL.md): verify promised behavior at the closest public boundary using the relevant production code. Keep a permanent test only if it can catch an important regression that existing guarantees or checks would miss.

These shared principles work alongside domain-specific guidance and the commitments of your own project. They help agents exercise your judgment consistently while preserving settled decisions and their rationale.

Work Mode and Architecture require reading every shared principle entrypoint in full. Supporting resources remain conditional unless a selected procedure requires broader reading.

## Work Mode

[Work Mode](skills/work-mode/SKILL.md) is the coordinating skill for general development work. It recovers your intent, existing decisions, constraints, and authorization, then selects the playbook that fits the current task. It carries the requested outcome through completion and verification.

The implementer verifies each change. A separate reviewer can inspect it before or after integration. Ask for human feedback when a choice needs judgment, such as picking between two prototypes. A PR gives collaborators a place to discuss the change asynchronously. You can also inspect it locally or authorize a direct push where the project permits one.

Select [Autopilot](skills/work-mode/playbooks/autopilot.md) to have a coordinator run one slice at a time with separate implementation and review agents. It verifies each accepted slice on a local integration branch before dependent work begins. Autopilot requires an active session with delegation available. See [review and integration](docs/overview.md#review-and-integration) for other ways to run checks.

## Repeatable playbooks

Playbooks turn recurring agent workflows into explicit procedures: when to enter, what context to gather, which steps and branches to follow, and what evidence establishes completion. Principles guide the decisions along the way. Each playbook belongs to a skill; read that skill's `SKILL.md` first for its shared rules and required context.

### Work Mode playbooks

| Playbook | What it helps you do |
| --- | --- |
| [Setup](skills/work-mode/playbooks/setup.md) | Prepare a workspace or fill the readiness gaps for a specific task. |
| [Research routing](skills/work-mode/playbooks/research.md) | Frame an information gap, call Research, and incorporate findings into the current task. |
| [Brainstorming](skills/work-mode/playbooks/brainstorming.md) | Explore an unsettled idea and resolve a direction with reasons and tradeoffs. |
| [Specification](skills/work-mode/playbooks/specification.md) | Define behavior, boundaries, and observable acceptance criteria for a product or feature. |
| [Planning](skills/work-mode/playbooks/planning.md) | Shape a scoped outcome, resolve dependencies, and establish completion checks. |
| [Create tasks](skills/work-mode/playbooks/create-tasks.md) | Turn scoped work into actionable tracker handoffs when requested. |
| [Execution](skills/work-mode/playbooks/execute.md) | Implement, integrate, and verify authorized work through completion. |
| [Simplify Tests](skills/work-mode/playbooks/simplify-tests.md) | Remove redundant tests and keep focused regression evidence. When test evidence changes, Execution calls this after focused checks pass and before final verification. |
| [Hill Climb](skills/work-mode/playbooks/hill-climb.md) | Explicitly opt in to bounded refactoring around an observable improvement and verified behavior. |
| [Autopilot](skills/work-mode/playbooks/autopilot.md) | Coordinate successive slices through implementation, independent review, repair and verified integration. |
| [Change Review](skills/work-mode/playbooks/change-review.md) | Find regressions in working changes, commits, ranges, branches or PRs, including work already integrated. |
| [Reconciliation](skills/work-mode/playbooks/reconciliation.md) | Check where implementations, contracts or records should agree and preserve intentional differences. |
| [Open PRs](skills/work-mode/playbooks/open-prs.md) | Open or update requested single or stacked GitHub PRs with correct bases and verification evidence. |
| [Bounded prototyping](skills/work-mode/playbooks/bounded-prototyping.md) | Run a focused experiment to answer a specific uncertainty before committing to a choice. |
| [Codebase review](skills/work-mode/playbooks/codebase-review.md) | Prioritize changes that make an existing codebase easier to change, and explain which risks the evidence supports or leaves open. |
| [Retrospective routing](skills/work-mode/playbooks/retrospective.md) | Gather completed-work context, call Retrospective, and incorporate its findings. |

### Interface First playbooks

Interface First owns UI design iteration and comparison with accepted designs.

| Playbook | What it helps you do |
| --- | --- |
| [UI design iteration](skills/interface-first/playbooks/design.md) | Explore and refine an interface using actual application components and scoped feedback. |
| [UI fidelity](skills/interface-first/playbooks/fidelity.md) | Compare an implementation with its accepted target and report or repair deviations within scope. |

### Research

[Research](skills/research/SKILL.md) gathers high-level information for decisions, including prior art, useful terminology, related approaches, and product comparisons. Its [research playbook](skills/research/playbooks/investigate.md) uses existing context, batches consequential intake questions, investigates autonomously, and returns concise cited findings with focused follow-up opportunities. Substantive findings stay in local Markdown. Current codebase mechanics and historical rationale remain with How and Why.

### Retrospective

Work Mode calls [Retrospective](skills/retrospective/SKILL.md) at completion or a blocked stop. It draws on the current session and surfaces a useful lesson when there is one. Autopilot does this once per slice. Ask for a [project retrospective](skills/retrospective/playbooks/project.md) to trace decisions across sessions or a [process retrospective](skills/retrospective/playbooks/process.md) to compare practices across projects you select.

You can also [evaluate a change](skills/retrospective/playbooks/evaluate.md) or use a separately configured host to [run periodic retrospectives](docs/overview.md#periodic-retrospectives).

### Writing with Agents

[Writing with Agents](skills/writing-with-agents/SKILL.md) helps develop and revise notes and drafts. It covers [outlining](skills/writing-with-agents/playbooks/outlining.md), [atomicity](skills/writing-with-agents/principles/atomicity.md), [refactoring notes](skills/writing-with-agents/playbooks/refactoring-notes.md), and [plain writing](skills/writing-with-agents/principles/plain-writing.md) following ISO 24495-1:2023. [Progressive disclosure](skills/writing-with-agents/principles/progressive-disclosure.md) guides executive briefs and business proposals from high-level context and the main point into supporting detail.

[Project documentation](skills/writing-with-agents/principles/project-documentation.md) uses a calm, objective voice and names people only when their identity matters. [Vision](skills/vision/SKILL.md) applies this guidance to drafts and revisions so contributors can see what the project commits to and why.

### Understand an application

Use these skills directly for read-only investigation or a conversational walkthrough. They inspect existing evidence without running the application or its tests.

| Skill | What it helps you understand |
| --- | --- |
| [How](skills/how/SKILL.md) | How behavior happens through composition, information flow, state ownership, contracts, seams, and failure paths. |
| [Why](skills/why/SKILL.md) | The recorded and inferred rationale behind design decisions, their tradeoffs, and known unknowns. |
| [Teach](skills/teach/SKILL.md) | How the application is built and why, through progressive diagrams and conversation tailored to your task and familiarity. |

Teach calls How, Why, or both as needed, then helps you zoom between the larger system and relevant implementation details. How and Why also return useful findings and analytical diagrams independently.

### Common paths through the work

Start where your task is now. These are example paths; preparation, specification, planning, and task creation are selected when needed. Transitions continue within the scope you authorized.

```mermaid
flowchart TD
    Goal[Your goal and current context] --> Mode
    subgraph WorkMode[Work Mode]
        Mode[Recover context and select a playbook] --> Need{What is needed now?}
        Brainstorm[Brainstorming]
        Spec[Specification]
        Plan[Planning]
        Execute[Execution]
        Tasks[Create tasks]
        Prototype[Bounded prototyping]
        Setup[Setup]
        ResearchRoute[Research routing]
        Changes[Change Review]
        Compare[Reconciliation]
        Review[Codebase review]
        RetroRoute[Retrospective routing]
    end
    subgraph InterfaceFirst[Interface First]
        Design[UI design iteration]
        Fidelity[UI fidelity]
    end
    Retro[Retrospective skill]
    Research[Research skill]
    Need -->|Gather information or prior art| ResearchRoute
    ResearchRoute --> Research
    Plan -.->|Resolve an information gap and return| ResearchRoute
    Need -->|Unsettled idea| Brainstorm
    Brainstorm -->|Define the contract| Spec
    Spec -->|Shape delivery| Plan
    Need -->|Known outcome, unresolved approach| Plan
    Need -->|Ready to implement or fix| Execute
    Plan -->|Implementation authorized| Execute
    Plan -->|Tracker handoff requested| Tasks
    Plan -.->|Test an uncertain choice and return| Prototype
    Plan -.->|Resolve a UI question and return| Design
    Execute -.->|Fill readiness gaps and return| Setup
    Execute -.->|Compare accepted UI and return| Fidelity
    Execute --> Result[Verified work at the agreed destination]
    Need -->|Inspect a change| Changes
    Need -->|Check agreement| Compare
    Changes --> Findings[Findings and evidence]
    Compare --> Findings
    Need -->|Improve existing code| Review
    Need -->|Learn from completed work| RetroRoute
    RetroRoute --> Retro
    Review --> Backlog[Prioritized improvements]
    Retro --> Backlog
```

Each skill can also be used directly through its entrypoint. Calls between skills can happen in the same agent session; the calling skill consumes the result and resumes the original work.

## How it works

Each folder under [`skills/`](skills/) has a `SKILL.md` entrypoint. Its frontmatter names the skill and describes when to use it; its body supplies core guidance and links to relevant resources.

```text
skills/<name>/
  SKILL.md       Scope, core guidance, and resource selection
  playbooks/     Repeatable task procedures
  principles/    Decision rules specific to this skill
  references/    Supporting contracts, examples, and detail
  topics/        Guidance organized by subject
  scripts/       Executable helpers and checks
  assets/        Templates and other reusable files
```

Supporting directories are optional. Shared principles have their own `principle-*` skill folders so several capabilities can use the same judgment without duplicating it.

Skills stay focused on one responsibility. The agent reads the entrypoint, selects the relevant playbook or guidance, and loads supporting detail as needed. The caller remains responsible for the overall outcome.

## Use the skills

1. Install the `skills/` contents together in your agent's configured skills directory, preserving the sibling folders and their internal files. Relative links let the pack move between projects without fixed disk locations. Discovery locations and invocation syntax depend on your agent host.
2. Describe the outcome, relevant project context, constraints, and what completion means. Explicitly select the entry skill. All skills in this pack disable implicit invocation in Cursor and Codex metadata.
3. Have the agent read the selected `SKILL.md` and the resources it requires. That skill can explicitly call another through its relative pack link; the agent reads and follows the referenced instructions before continuing. Mentioning a name does not load its instructions.
4. Review the result and its evidence against your goal. Skills guide work within your existing authorization and project rules.

You can also try a skill directly from this checkout:

> Read `skills/work-mode/SKILL.md` and use its execution playbook to fix this bug. Preserve the existing API and verify the failing behavior.

For a goal that should proceed through reviewed slices:

> Read `skills/work-mode/SKILL.md` and implement this approved goal on autopilot. Leave the result locally for my review.

Other skills supply focused guidance: [Vision](skills/vision/SKILL.md) helps define project commitments; [Architecture](skills/architecture/SKILL.md), [TypeScript](skills/typescript-best-practices/SKILL.md), and [Effect](skills/effect-best-practices/SKILL.md) guide technical decisions; [TDD](skills/tdd/SKILL.md) supports deliberately selected test-first work. Some skills can also use an optional external Project Hygiene skill when available.

## Adapt them to your work

These skills encode opinionated working preferences. Read them, keep the judgments you agree with, and revise the rest for your projects.

- **Start with one recurring decision or workflow.** Copy a relevant skill folder and narrow its scope. If you rename it, update its frontmatter and references to its name.
- **Write principles from real tradeoffs.** Explain what to prefer, why, and when an exception makes sense. Keep project-specific commitments in the consuming project's instructions or vision; promote a shared principle only when it proves useful across capabilities.
- **Tailor playbooks to actual work.** Set their inputs, steps, branches, completion evidence, and return expectations. Keep workflow-wide rules in the owning `SKILL.md` and task-specific sequencing in its playbook.
- **Keep guidance easy to navigate.** Separate `Rules` from `Constraints`, use `Gotchas` for consequential failure patterns, and move conditional detail into linked resources. Keep each contract in one place.
- **Try changes on a real task.** Check whether the agent makes the intended decisions and produces a useful result. Validate changed frontmatter, local links, and executable helpers; use behavioral evidence to assess the guidance itself.

Improve these instructions from experience. When a compiler check, test, or script can prevent a recurring mistake, prefer that enforcement over another reminder.

See the [overview](docs/overview.md) for the library's structure, design rationale, and examples of how skills call one another and resume work.

## Releases

Releases version the whole skill pack. Run `pnpm install --frozen-lockfile`, then `pnpm run changeset` to
record a change. Merging changesets into `main` opens a version pull request;
merging that pull request creates a Git tag and GitHub release with release notes.
See the [release guide](.changeset/README.md) for bump choices and GitHub setup.

## Development checks

CI checks skill metadata, Markdown links, and release tooling in separate
jobs. Use a Node.js version supported by [`package.json`](package.json), install
with `pnpm install --frozen-lockfile`, then run:

```sh
pnpm run check
pnpm run check-version
```

The frontmatter checker uses Effect Schema and YAML to validate skill frontmatter
and explicit activation policies in host configuration. A separate Markdown link
checker validates portable local links and heading fragments. Node runs the
TypeScript checkers directly with `--experimental-strip-types`; type checking runs
separately. Instruction quality still requires review.

## Inspiration

This project was inspired by the approaches and agent skills in:

- [Cursor's pstack plugin](https://github.com/cursor/plugins/tree/main/pstack)
- [Matt Pocock's skills](https://github.com/mattpocock/skills)
- [Addy Osmani's agent skills](https://github.com/addyosmani/agent-skills/)
- [Kuncheng's Vision](https://github.com/kunchenguid/vision)

## License

Released under the [MIT License](LICENSE).
