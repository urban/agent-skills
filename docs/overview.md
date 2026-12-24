# Overview

This library packages reusable guidance for agents as **skills**. A skill is a selectable capability or workflow with a `SKILL.md` entrypoint and, when useful, supporting files. Skills can be used directly or composed: one skill can select a procedure, consult shared guidance, or call another skill for specialist work.

The folders and files described here are the library's organization, not separate platform file types. Hosts have different discovery and invocation mechanisms, but the skill entrypoint and its metadata identify the unit people select.

## The parts of a skill

| Part | Role in the system | Usual location |
| --- | --- | --- |
| Skill entrypoint | Names a capability, describes when it applies, and provides its core guidance and links to supporting material. | `skills/<name>/SKILL.md` |
| Playbook | Describes a repeatable path through one kind of work, including its starting conditions, steps, branches, and completion evidence. | `<skill>/playbooks/<task>.md` |
| Principle | Explains a decision rule. It may live in a skill's entrypoint, in a local principles file, or in a shared principle skill used by several capabilities. | `<skill>/principles/<rule>.md` or `skills/principle-<name>/SKILL.md` |
| Reference or topic | Holds supporting detail, examples, or subject knowledge that is useful only for some tasks. These files support a skill and are not independent entrypoints. | `<skill>/references/` or `<skill>/topics/` |
| Script or asset | Supplies an executable helper, template, or other reusable material used by a skill. | `<skill>/scripts/` or `<skill>/assets/` |

Each skill has one coherent responsibility. Some skills describe a reusable job with a defined result; others provide capability or knowledge that applies across many tasks. A coordinating skill can bring several capabilities together, while each specialist can still be selected directly.

## Folder layout

```text
docs/                           Guides for people using and maintaining the library
skills/
  <skill>/
    SKILL.md                    Entrypoint, scope, core guidance, and resource links
    playbooks/<task>.md          Optional task procedures
    principles/<rule>.md        Optional local decision rules
    references/<detail>.md      Optional supporting contracts, examples, and detail
    topics/<subject>.md         Optional subject-based knowledge
    scripts/                    Optional executable helpers and checks
    assets/                     Optional templates and output materials
  principle-<name>/SKILL.md      Shared decision guidance
```

A short skill may consist of a single `SKILL.md`; supporting directories appear only when they serve that skill. Work products and project-specific records belong to the project using the skills, rather than to the reusable library.

## How a request moves through the system

```mermaid
flowchart TD
    Goal[User goal] -->|selects directly| Skill[Capability skill]
    Goal -->|selects a coordinator| Mode[Coordinating skill, such as Work Mode]
    Mode --> Playbook[Selected playbook]
    Playbook -->|calls when useful| Specialist[Specialist skill]
    Specialist -->|returns findings and evidence| Playbook
    Playbook -->|integrates the result| Outcome[Requested outcome]
    Skill -->|uses as needed| Guidance[Principles and supporting resources]
    Playbook -->|uses as needed| Guidance
```

The diagram shows two entry paths: a person can select a focused skill directly, or select a coordinating skill that chooses a suitable playbook. The playbook may call a specialist when another capability is needed. The specialist returns its result to the caller, which uses that result and continues the original work.

For example, Work Mode can use a planning playbook to shape a delivery plan and call Interface First to resolve a UI question. Interface First returns design findings and open decisions; Work Mode incorporates them and continues planning. Interface First can also be used directly for a focused UI design or fidelity task, without Work Mode.

For an information gap, Work Mode's [research playbook](../skills/work-mode/playbooks/research.md) calls [Research](../skills/research/SKILL.md) with a bounded question and the existing context. Research finds prior art and supporting sources, then returns findings and limits for the caller to incorporate. It can also answer a standalone research request; How and Why retain ownership of current codebase mechanics and historical rationale.

The selected entry skill remains responsible for the requested outcome. A specialist's result is one part of the work when the original request is broader. This composition happens through instructions and links; it does not require separate agents, chats, a network protocol, or a universal handoff format. There is no required pipeline through every skill: the entry point depends on the work at hand.

## Review and integration

A slice leaves the software in a valid state even if the next change is delayed. For example, a server can learn to accept both old and new request formats before clients switch. Each step has an observable result and its own checks. Several slices can share a task or PR.

The implementer checks the actual change and reports what was exercised. An author may miss an assumption shared by the code and its tests. [Change Review](../skills/work-mode/playbooks/change-review.md) lets a separate reviewer work from the intended behavior, inspect callers and test a counterexample. [Autopilot](../skills/work-mode/playbooks/autopilot.md) requires that independent pass before local integration of each slice. Ordinary execution can finish with author verification where no other review is required.

Human review serves a different purpose. A designer can choose between two proposed interactions in a local preview. A collaborator can resolve an API question asynchronously on a requested PR. A settled design can proceed through fidelity checks without another approval. [Execution](../skills/work-mode/playbooks/execute.md#reach-the-authorized-destination) respects the agreed destination, including a direct push when authorized. A published PR, an integrated change and a release are separate outcomes.

To focus your attention on one decision, try “Use Work Mode on Autopilot. Show me the server compatibility change before integrating it. Keep the work local.” The [review inbox](../skills/work-mode/playbooks/autopilot.md#human-review-inbox) shows the task ID, revisions, evidence and open question at that checkpoint. If a repair changes how the server treats old clients, Autopilot shows the difference and asks you to decide again on that point.

### After integration

A user can start a fresh review session without a lead agent. Try either request in a checkout with this pack.

> Read `skills/work-mode/SKILL.md`. Review the last three commits on the default branch as one change. Identify what still fails at the tip. Report only.

> Read `skills/work-mode/SKILL.md`. Reconcile the documented CLI options with the current parser and help output. Preserve intentional aliases and report unresolved differences.

The first asks which regressions the change introduced. The second uses [Reconciliation](../skills/work-mode/playbooks/reconciliation.md) to check a promise across sources. An active coordinator can assign either task. A separately configured push event or scheduled job can also start one, supplying pinned revisions, scope and a place for results. The pack includes [instructions for these callers](../skills/work-mode/references/coordination.md#post-integration-checks) and installs no background process.

## Learning from development

Work Mode uses ordinary updates to explain which skills shaped the work and which corrections changed its direction. When commits are authorized, each [commit](../skills/work-mode/references/commits.md) keeps a coherent change together with the reason a future reader might otherwise miss.

At completion or a blocked stop, the owner takes a [short retrospective](../skills/retrospective/playbooks/incremental.md) using the evidence at hand. Autopilot does this once per slice. If two reviewers spot the same stale generated file and a build confirms it, that is one mistake. A useful lesson might be to check generated output before the build. Routine success needs no extra report.

For a broader question, select [Retrospective](../skills/retrospective/SKILL.md) directly or through Work Mode. A comprehensive investigation can focus on one assignment or use existing history across sessions.

- “Review this project's client generation failures since the last release.” A [project retrospective](../skills/retrospective/playbooks/project.md) connects session decisions, commits, reviews and checks, counting repeated reports of the same incident once.
- “Compare how the two projects I've selected verify public entrypoints.” A [process retrospective](../skills/retrospective/playbooks/process.md) tests whether the underlying cause is shared, preserves local exceptions and limits the answer to details suitable for its audience.

Both can resume from a previous answer with known coverage. Missing sources stay visible. Neither requires a separate log.

You can also ask, “Did the client freshness check help, and can we remove the manual reminder?” [Evaluate the change](../skills/retrospective/playbooks/evaluate.md) against work that could have produced stale output. [Compare the simpler procedure](../skills/retrospective/playbooks/simplify-guidance.md) on a stale client and a valid build. A quiet week without relevant changes tells you little about the protection.

### Periodic retrospectives

Use the same [periodic procedure](../skills/retrospective/playbooks/periodic.md) manually or from a host you configure separately. Choose the authorized projects, source access, time zone, first interval and private result destination. The host must be able to read any earlier result you want it to use. These examples assume paths relative to the installed pack root.

**Weekly project example**

> Read `retrospective/SKILL.md` in full from the installed pack, follow its guidance and load only the resources required for this periodic project retrospective. Review verification failures in the current project through the scheduled cutoff. On the first run cover the preceding seven days. Resume from known coverage thereafter. Return findings and gaps here. Make no edits.

**Monthly process example**

> Read `retrospective/SKILL.md` in full from the installed pack, follow its guidance and load only the resources required for this periodic process retrospective. Compare verification decisions across the projects explicitly listed in this assignment. Start with the previous calendar month, then resume through each monthly cutoff. Return sanitized findings here. Identify any gaps and leave proposed changes for their owners.

Scheduling, access to additional projects and authorization to implement improvements are separate decisions.

## Selecting skills and loading guidance

Skills in this pack require deliberate activation. A person selects an entry skill, or an already selected skill explicitly calls another skill when its expertise is needed. The frontmatter description helps identify a skill's purpose; the entrypoint explains its scope and links to the guidance it uses.

The entrypoint is the starting point for a skill. It carries the core guidance shared across that skill's work. A playbook or task can call for additional files when relevant, so references and topics are available without loading every detail for every task. Work Mode and Architecture depend on all shared principle entrypoints; other skills draw on the principles and supporting resources relevant to the task, unless a procedure calls for broader reading.

A shared principle skill gives a decision rule a stable home when that rule applies across capabilities. Its `SKILL.md` contains the judgment and important limits, so it can be read as complete guidance on its own. Conditional resources hold supporting examples and detail for cases that need them. Domain-specific examples and exceptions remain with the skills whose vocabulary or procedures they depend on.

## Composition and portability

Skills are designed to live together as sibling folders in an installed pack. Links between skills and their resources are relative to the file containing each link, so the pack can move without depending on a particular home directory or installation path. For example, a link from `work-mode/SKILL.md` to Interface First is `../interface-first/SKILL.md`; the same link from `work-mode/playbooks/planning.md` is `../../interface-first/SKILL.md` because the playbook is one directory deeper.

A link identifies the relevant instructions but does not load them by itself. A skill that calls another explains when the specialist is useful and directs the agent to read that specialist's entrypoint and follow its guidance. The caller supplies the current goal and relevant context, and then incorporates the returned result.

This explicit selection keeps skill composition understandable: a skill link documents a relationship in the pack, while the selected entrypoint and task determine which guidance is brought into the work.
