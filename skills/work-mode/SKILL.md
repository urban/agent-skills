---
name: work-mode
description: Recover intent, decisions, constraints, and authorization from a prompt, conversation, or session evidence; select a playbook and carry scoped work through completion. Use for setup, research, brainstorming, specification, planning, task creation, execution, test simplification, explicitly selected autopilot or hill climbing, opening single or stacked PRs, bounded prototypes, codebase reviews, or retrospectives.
disable-model-invocation: true
---

## Rules

- Reconstruct the desired outcome before selecting a procedure. Preserve settled choices, their rationale, and existing authorization; ask only about consequential gaps the available context cannot resolve.
- Enter at the current decision. A previous design, experiment, or review may already supply its prerequisites; do not restart discovery or require every lifecycle stage.
- Carry authorized work through execution and verification, whether acting directly or coordinating permitted subagents. A plan or delegation is not completion of an implementation request.
- Keep evidence, interpretation, proposed choices, accepted decisions, implementation, and verification distinct. Preserve enough actual context for a fresh executor, rather than merely naming a skill or summarizing a conclusion.
- Make [session evidence](references/context-and-handoff.md#make-session-evidence-useful) recoverable in normal updates. Identify the skills and playbooks actually applied, their purpose and consequential changes of direction.
- As owner, run the [incremental retrospective](playbooks/retrospective.md#incremental-retrospective) once when meaningful development work completes or reaches a blocked stop. No separate prompt is needed. Autopilot owns this per slice. Workers and nested procedures return observations to the owner.
- Read the shared principles in full as required below. Select other expertise and playbooks by the current decision; their guidance stays with its owning skill.

## Constraints

- Do not expand scope through a transition, create tickets automatically, or infer approval from silence, a saved artifact, passing checks, or prototype success.
- Add human approval/checkpoint gates only when the user or explicit project requirements call for them. Keep a genuine unresolved prerequisite visible and block only its dependent work so independent authorized work can continue.
- Do not ask again for approval already covering the work. Ask for a material unresolved decision or genuinely additional authorization; host and project permissions still apply.
- Do not replace specialist workflows with a generic pipeline. Bounded high-level research uses `research`; selected test-first cycles use `tdd`; UI design iteration and fidelity assessment use `interface-first`; process retrospectives use `retrospective`. Work Mode owns specification, general setup, planning, task creation, execution, PR opening, codebase review and overall completion; decision records follow project conventions.
- Open PRs only when requested, preserving the user's single-PR or stacked-PR choice. Opening ends with correctly opened PRs and verification evidence; it does not establish readiness to merge. PR monitoring, standalone adversarial review, merging/shipping, release/deployment and autonomous delivery beyond the selected slice loop are outside this capability. Do not append opening to investigations or other playbooks automatically.
- Run the autopilot playbook only when explicitly selected for an authorized goal. It owns implementation, independent slice review and local integration through completion; ordinary execution does not acquire its review or delegation requirements. Merge-risk assessment remains a separately requested aid to human review, outside the loop.
- Do not impose delegation, model, concurrency, worker-reuse, or scheduling policy over host/project rules. Ordinary execution may stay local; the selected autopilot playbook requires separate implementation and review agents. Missing or prohibited delegation blocks that loop rather than silently substituting author self-review.
- Do not treat a source mention as access to its contents, a worker report as verified integration, or a missing tool as proof the underlying capability is absent.

## Requirements

A prompt, an ongoing/previous conversation, or session evidence identifying work to recover. Use relevant project instructions, owning artifacts, current code, prior decisions, and tools when available. Name inaccessible history and its effect; do not invent it. No new document pack, tracker, or handoff file is required.

## Principles

Before selecting a playbook or proposing work, discover every sibling `principle-*` skill folder in this pack, including symlinks. Read each complete `SKILL.md` and follow its applicable guidance; do not filter these entrypoint reads by perceived relevance.

Reuse full reads still available in the current context. Summaries and metadata do not substitute for the text; retrieve truncated portions and report inaccessible guidance. Supporting resources remain conditional unless the selected procedure requires broader reading.

**Core**

- [Reuse Before Reinventing](../principle-reuse-before-reinventing/SKILL.md)
- [Layers All the Way Down](../principle-layers-all-the-way-down/SKILL.md)
- [Preserve Optionality](../principle-preserve-optionality/SKILL.md)
- [Design for Feedback](../principle-design-for-feedback/SKILL.md)

**Architecture**

- [Type System Discipline](../principle-type-system-discipline/SKILL.md)
- [Test Capabilities](../principle-test-capabilities/SKILL.md)

## Workflow

1. **Recover context.** Use [context intake](references/context-and-handoff.md) to establish outcome, scope, decisions/rationale, authorization, evidence, open questions, and the actual current state. Inspect sources to answer named questions. Continue independent work while a dependent decision is pending.
2. **Choose the next work.** Use the table below, respecting an explicit playbook choice. If an implementation request is already executable, select execution; do not force brainstorming, planning, setup or ticket creation first. Read and follow selected specialist entrypoints through the relative pack links in [skill routing](references/skill-routing.md).
3. **Execute and follow through.** Read only the selected playbook(s) and their required resources. Invoke specialists at the step that needs them using the [call-and-return instructions](references/skill-routing.md#call-and-return-within-a-playbook), consume the result, and resume the owning playbook. This need not create a separate agent or chat. Use [coordination](references/coordination.md) when handing off or delegating. Evaluate transitions against the recovered current outcome and authorization, including explicit scope changes: continue when already covered, propose genuinely new work otherwise. A completed playbook is a milestone when the user authorized a larger outcome.
4. **Close accurately.** Verify the actual result against the selected scope. End at completion, a genuine blocker, or a user decision; state which one. Preserve continuation context in the existing project record or a concise handoff when another executor needs it.

| Current need                                              | Read / route                                                                                 | Expected result                                                             |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Prepare a project or fill concrete readiness gaps         | [Setup](playbooks/setup.md)                                                                  | Proportionate workspace and run/check readiness                             |
| Gather high-level evidence, prior art, or comparisons     | [Research](playbooks/research.md)                                                            | Cited findings and decision implications through `research`                 |
| Shape a deliverable and resolve its dependencies          | [Planning](playbooks/planning.md)                                                            | Scoped plan with decisions, evidence and remaining uncertainty              |
| Create tracker handoffs from scoped work                  | [Create tasks](playbooks/create-tasks.md)                                                    | Read-back tasks and genuine prerequisites; no implementation                |
| Implement or repair authorized work, ticketed or direct   | [Execute](playbooks/execute.md)                                                              | Integrated result and focused verification                                  |
| Simplify tests in a selected diff or suite                | [Simplify Tests](playbooks/simplify-tests.md)                                                | Smaller or clearer tests with evidence for consequential behavior             |
| Explicitly iterate on a bounded refactoring goal          | [Hill Climb](playbooks/hill-climb.md)                                                        | Accepted improvements with checked behavior guardrails                       |
| Explicitly coordinate slices through implementation and independent review | [Autopilot](playbooks/autopilot.md)                                      | Reviewed, verified slices integrated toward the authorized goal             |
| Open or update requested single or stacked GitHub PRs    | [Open PRs](playbooks/open-prs.md)                                                            | Correctly based PRs, review package and actual verification evidence         |
| Resolve an open-ended idea or unsettled design direction  | [Brainstorming](playbooks/brainstorming.md)                                                  | Reviewed direction, rationale, and explicit remaining decisions             |
| Create or revise a product/feature spec or PRD            | [Specification](playbooks/specification.md)                                                  | Reviewed contract, observable acceptance, and readiness for a defined scope |
| Obtain evidence about a specific uncertain choice         | [Bounded prototyping](playbooks/bounded-prototyping.md)                                      | Inspectable findings with limits and decision implications                  |
| Assess existing codebase quality or ease of future change | [Codebase review](playbooks/codebase-review.md)                                              | Prioritized, evidence-backed codebase improvements                          |
| Learn from how actual work was performed                  | [Retrospective](playbooks/retrospective.md)                                                  | Evidence-backed process improvements through `retrospective`                |
| Preserve consequential decision rationale                 | [Context and handoff](references/context-and-handoff.md#preserve-rationale-where-it-belongs) | Accurate decision state and history in the project's owning record          |
| Iterate on UI design or assess fidelity                   | [Specialist routing](references/skill-routing.md)                                            | Existing `interface-first` workflow                                         |

Patch/PR review assesses a particular diff and its regressions; use the project's patch-review guidance directly. The selected autopilot assigns scoped independent slice review without introducing a standalone adversarial-review capability. Do not silently turn either into a codebase audit. Codebase review and retrospective may both be selected when requested, with one consolidated backlog.

## Gotchas

- If the latest message replaces the whole recovered task, a status question or correction can erase the original goal. Treat it as steering unless it actually cancels or changes the outcome.
- If every request starts at brainstorming, approved implementation becomes another proposal. Recover prior decisions and enter the work that remains.
- If a handoff says only “use the spec,” the next executor loses approval scope, exceptions, and why a boundary exists. Include the actual commitments, rationale, locations, and pending decisions.
- If a prototype's success becomes adoption, shortcuts acquire production authority. Return evidence to the owning decision and continue only within authorization.
- If a broad review follows only a recent diff, local observations masquerade as codebase coverage. Map the requested scope and disclose what was not inspected.
- If a retrospective reads only source code, plausible delays and motives become invented history. Use actual session evidence and limit conclusions when it is missing.
- If specialist or delegated completion closes the parent task, integration and verification can remain undone. Check the owned result against the original completion conditions.
- If recording a decision creates a new approval gate or document hierarchy, preservation stalls authorized work. Update the owning record proportionately and preserve the existing authority.

## Deliverables

- The requested result, with proportionate artifacts and evidence from the selected playbook or specialist workflow; reuse the project's owning records and destinations.
- A concise report of what completed, where the result lives, what was verified and its limits, and any blocker or precise user decision still needed. Distinguish recommendations from executed changes.
- When continuing elsewhere: sufficient context to act, including accepted scope, rationale not recoverable from code, existing authorization, current state, and the next action. Internal working notes stay local unless another destination was requested.

## References

- [Commit boundaries and intent](references/commits.md) guides authorized commits and preserves reasons that the diff cannot explain.
- [Context and handoff](references/context-and-handoff.md): Read when: recovering session intent, resolving conflicting evidence, or preparing a fresh executor.
- [Skill routing](references/skill-routing.md): Read when: locating specialist or review methodology, selecting technical expertise, or handling an unavailable skill.
- [Coordination](references/coordination.md): Read when: deciding whether to delegate, assigning ownership, integrating work, or transitioning between executors.
