# Agent skills

An opinionated collection of skills for coding agents. Shared engineering principles and repeatable workflows let developers carry their practices across projects and sessions without restating them in every prompt.

[Work Mode](skills/work-mode/SKILL.md) is the primary skill for everyday development. It selects a playbook for the task, calls on specialist skills as needed, and follows the work through verification.

## Development principles

These principles guide decisions across the library, from choosing an architecture to reviewing a patch. Each explains a tradeoff and when to make an exception. Project constraints and existing decisions shape how the agent applies them.

- [Reuse before reinventing](skills/principle-reuse-before-reinventing/SKILL.md) — Try existing capabilities first. Identify the unmet requirement before building something new.
- [Layers all the way down](skills/principle-layers-all-the-way-down/SKILL.md) — Build specialized capabilities from simpler ones with clear rules for how they fit together.
- [Preserve optionality](skills/principle-preserve-optionality/SKILL.md) — Keep independent choices easy to change. Weigh the cost of flexibility against the cost of changing direction later.
- [Design for feedback](skills/principle-design-for-feedback/SKILL.md) — Make mistakes visible and check whether a change actually improves the outcome.
- [Correctness by construction](skills/principle-correctness-by-construction/SKILL.md) — Design state transitions that preserve domain rules wherever those rules could be broken.
- [Type system discipline](skills/principle-type-system-discipline/SKILL.md) — Model valid states explicitly so the compiler can reject invalid combinations.
- [Test capabilities](skills/principle-test-capabilities/SKILL.md) — Verify promised behavior at the closest public boundary that exercises the relevant production code.

## Work Mode

Work Mode starts from the current state of the project, the intended outcome, and the decisions already made. It preserves the reasons behind those decisions and stays within the scope the developer authorized.

[Gardening](skills/work-mode/playbooks/gardening.md) happens on every implementation slice. Work Mode looks for code and tests the change makes redundant, follows removals to unused dependencies, and strengthens checks where protection would otherwise be lost. Reviews flag the same issues without editing.

### Playbooks

Each [playbook](skills/work-mode/playbooks/) describes how to approach a recurring task and what evidence shows it’s complete. Work Mode can go straight to reviewing a patch or pause during planning to test an uncertain assumption with a prototype.

| Area | Playbooks |
| --- | --- |
| Discovery | [Brainstorming](skills/work-mode/playbooks/brainstorming.md), [Research](skills/work-mode/playbooks/research.md), [Prototyping](skills/work-mode/playbooks/prototyping.md) |
| Definition | [Specification](skills/work-mode/playbooks/specification.md), [Planning](skills/work-mode/playbooks/planning.md), [Create tasks](skills/work-mode/playbooks/create-tasks.md) |
| Delivery | [Setup](skills/work-mode/playbooks/setup.md), [Execution](skills/work-mode/playbooks/execute.md), [Open PRs](skills/work-mode/playbooks/open-prs.md) |
| Improvement | [Simplify Tests](skills/work-mode/playbooks/simplify-tests.md), [Hill Climb](skills/work-mode/playbooks/hill-climb.md), [Reconciliation](skills/work-mode/playbooks/reconciliation.md) |
| Review | [Change Review](skills/work-mode/playbooks/change-review.md), [Codebase Review](skills/work-mode/playbooks/codebase-review.md), [Retrospective](skills/work-mode/playbooks/retrospective.md) |
| Coordination | [Autopilot](skills/work-mode/playbooks/autopilot.md) |

When explicitly requested, **Autopilot** coordinates separate implementation and review agents. It verifies each change on a local integration branch before dependent work begins. The agent host must support delegation.

[Model routing](skills/work-mode/references/model-routing.md) defaults to Balanced where the host allows model selection. Try “Use Work Mode on Autopilot with Economy for implementation and Thorough for review. Ask a separate routing advisor to classify uncertain tasks.”

## Specialist skills

Work Mode can call a specialist for a specific question, incorporate the result, and resume the original task. Developers can also invoke any specialist directly.

### Engineering

[Architecture](skills/architecture/SKILL.md) guides system design. [TypeScript](skills/typescript-best-practices/SKILL.md) and [Effect](skills/effect-best-practices/SKILL.md) cover implementation practices. [TDD](skills/tdd/SKILL.md) guides test-first development.

[Formal Verification](skills/formal-verification/SKILL.md) checks state machines before implementation and tests whether the code still honors the design. See [a worked example with Interface First, TLA-TS and Effect](docs/formal-verification.md).

### Design and research

[Interface First](skills/interface-first/SKILL.md) helps refine interfaces and compare implementations with approved designs. [Research](skills/research/SKILL.md) investigates prior art and compares approaches using cited sources.

### Understanding a codebase

[How](skills/how/SKILL.md) traces behavior through the code. [Why](skills/why/SKILL.md) examines the rationale behind design decisions. [Teach](skills/teach/SKILL.md) uses diagrams and conversation to walk developers through an unfamiliar system.

### Writing and reflection

[Vision](skills/vision/SKILL.md) defines project direction and commitments. [Writing with Agents](skills/writing-with-agents/SKILL.md) helps organize ideas and revise drafts. [Retrospective](skills/retrospective/SKILL.md) examines completed work for ways to improve development practices.

## Using the skills

Install the contents of [`skills/`](skills/) together in your agent’s skills directory. Keep the folders side by side so links between skills resolve.

The pack disables implicit invocation in Codex and Cursor. Select Work Mode or a specialist explicitly. On other hosts, you can ask the agent to read and follow the selected skill’s `SKILL.md`.

See the [overview](docs/overview.md) for how skills work together.

## Adapting the skills

Start with a decision you often revisit or a workflow you repeat. Adjust the relevant principle or playbook and try it on a real task. Check whether the agent made a better decision. When a type, test, or script can reliably prevent a recurring mistake, prefer that safeguard.

## Inspiration

- [Cursor's pstack plugin](https://github.com/cursor/plugins/tree/main/pstack)
- [Matt Pocock's skills](https://github.com/mattpocock/skills)
- [Addy Osmani's agent skills](https://github.com/addyosmani/agent-skills/)
- [Kuncheng's Vision](https://github.com/kunchenguid/vision)

## License

Released under the [MIT License](LICENSE).
