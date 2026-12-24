---
name: work-mode
description: Recover intent, decisions and authorization from requests or session evidence. Coordinate development through planning, execution, verification and authorized integration. Select for setup, research, brainstorming, specs, tasks, test simplification, explicit Autopilot or Hill Climb, PR opening, prototypes, change or codebase review, reconciliation and retrospectives.
disable-model-invocation: true
---

## Rules

- Reconstruct the desired outcome before selecting a procedure. Preserve settled choices, their rationale, and existing authorization; ask only about consequential gaps the available context cannot resolve.
- Enter at the current decision. A previous design, experiment, or review may already supply its prerequisites; do not restart discovery or require every lifecycle stage.
- Give each slice one review question a person can answer in one sitting from the change and its evidence. If they could accept one part and reject another, separate those decisions. Choose the smallest coherent change you can verify and integrate against its prerequisites. Leave the system valid if later work is delayed. A slice by itself requires no dedicated ticket, branch, worktree, PR or human checkpoint.
- Make [gardening](playbooks/gardening.md) part of every implementation slice, change review and codebase review without waiting for a cleanup request. Improve the affected capability within the same review question and authority. Reviewers return findings only. Leave unrelated work alone.
- Give each implementation agent a dedicated [Git worktree](references/coordination.md#protect-overlapping-work) in Autopilot or when the user explicitly requests one. Otherwise work in place by default and prefer separate worktrees when edits could overlap. Read-only reviewers can inspect the assigned checkout.
- Carry authorized work through verification to the agreed destination. Preserve existing authority and limits when coordinating workers. A plan or delegation alone cannot complete implementation.
- Before dispatching permitted subagents, use [model routing](references/model-routing.md) to match each assignment to a model and reasoning effort within the user’s budget.
- Keep evidence, interpretation, proposed choices, accepted decisions, implementation, and verification distinct. Preserve enough actual context for a fresh executor, rather than merely naming a skill or summarizing a conclusion.
- Make [session evidence](references/context-and-handoff.md#make-session-evidence-useful) recoverable in normal updates. Identify the skills and playbooks actually applied, their purpose and consequential changes of direction.
- As owner, run the [incremental retrospective](playbooks/retrospective.md#incremental-retrospective) once when meaningful development work completes or reaches a blocked stop. No separate prompt is needed. Autopilot owns this per slice. Workers and nested procedures return observations to the owner.
- Read the shared principles in full as required below. Select other expertise and playbooks by the current decision; their guidance stays with its owning skill.

## Constraints

- Do not expand scope through a transition, create tickets automatically, or infer approval from silence, a saved artifact, passing checks, or prototype success.
- Do not ask again for approval already covering the work. Ask for a material unresolved decision or genuinely additional authorization; host and project permissions still apply.
- Do not replace specialist workflows with a generic pipeline. Bounded high-level research uses `research`; selected test-first cycles use `tdd`; UI design iteration and fidelity assessment use `interface-first`; process retrospectives use `retrospective`. Work Mode owns specification, general setup, planning, task creation, execution, PR opening, change and codebase review, reconciliation and overall completion; decision records follow project conventions.
- Select [Autopilot](playbooks/autopilot.md) only for an explicit instruction such as “implement this on autopilot” within Work Mode. It requires an active coordinator and permitted separate implementation and review agents. If unavailable, report the blocked requirement. Ordinary execution has no such dependency.
- Respect host and project rules for delegation, models, concurrency and worker reuse. PR monitoring or merging, adversarial review, merge-risk assessment, release and deployment remain outside Work Mode.
- Do not treat a source mention as access to its contents, a worker report as verified integration, or a missing tool as proof the underlying capability is absent.

## Verification, review and integration

- **Choose evidence.** For each design, specification, plan, implementation or review, explicitly consider formal verification and property-based testing before selecting checks. Apply the [verification choices](../principle-test-capabilities/SKILL.md#verification-choices) from the required Test Capabilities reading, even for small changes. In the user-facing result, briefly explain why each was used or skipped. Consolidate specialist decisions once per outcome and revisit them when the risk or evidence changes.
- **Author verification.** The implementer inspects the actual diff against the intended behavior, exercises the affected paths and reports evidence and gaps. An author can repeat checks but cannot supply independent review of their own work.
- **Independent review.** When selected or required, a non-author in a separate context uses [Change Review](playbooks/change-review.md) to look for defects and missed assumptions. Preserve the requested timing. Autopilot requires this before accepting each slice. Ordinary execution can recommend it for consequential uncertainty without creating a gate.
- **Human judgment.** Seek review on request or where project rules require it. When evidence cannot settle a consequential choice, present the alternatives, recommendation and precise decision needed. For example, show a subjective prototype locally. Keep settled UI choices closed. Pause only work that depends on the answer.
- **Collaboration.** A PR can invite asynchronous feedback or specialist help. Recommend one when useful. Open or update one only on request or when an explicit project requirement and publication authority both apply. Respect single versus stacked PRs. A request to inspect work before integration can be satisfied locally.
- **Destination.** For local Git integration, use the branch checked out in the original workspace at task start unless the user specifies a different branch. This includes the default branch when permitted. Honor project restrictions and requested review or PR boundaries. [Execution](playbooks/execute.md#reach-the-authorized-destination) distinguishes local work, a requested PR and an authorized direct push. Permission to edit, a favorable review or the absence of a PR requirement never grants permission to push.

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

- [Correctness by Construction](../principle-correctness-by-construction/SKILL.md)
- [Type System Discipline](../principle-type-system-discipline/SKILL.md)
- [Test Capabilities](../principle-test-capabilities/SKILL.md)

## Workflow

1. **Recover context.** Use [context intake](references/context-and-handoff.md) to establish outcome, scope, decisions/rationale, authorization, evidence, open questions, and the actual current state. Inspect sources to answer named questions. Continue independent work while a dependent decision is pending.
2. **Choose the next work.** Use the table below, respecting an explicit playbook choice. For ready implementation work, use Autopilot when explicitly selected and ordinary execution otherwise. Skip unnecessary preparation. Read and follow selected specialist entrypoints through the relative pack links in [skill routing](references/skill-routing.md).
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
| Explicitly work on autopilot                              | [Autopilot](playbooks/autopilot.md)                                                          | Independently reviewed slices integrated into the selected local branch    |
| Review changes before or after integration                | [Change Review](playbooks/change-review.md)                                                  | Findings and verification gaps tied to the inspected changes                |
| Check agreement across contracts, implementations or records | [Reconciliation](playbooks/reconciliation.md)                                             | Supported discrepancies, exceptions and verified repairs when authorized   |
| Draft a PR description locally, open or update single or stacked GitHub PRs | [Open PRs](playbooks/open-prs.md) | Review package and evidence, published only when authorized |
| Resolve an open-ended idea or unsettled design direction  | [Brainstorming](playbooks/brainstorming.md)                                                  | Reviewed direction, rationale, and explicit remaining decisions             |
| Create or revise a product/feature spec or PRD            | [Specification](playbooks/specification.md)                                                  | Reviewed contract, observable acceptance, and readiness for a defined scope |
| Obtain evidence about a specific uncertain choice         | [Prototyping](playbooks/prototyping.md)                                                      | Inspectable findings with limits and decision implications                  |
| Assess existing codebase quality or ease of future change | [Codebase review](playbooks/codebase-review.md)                                              | Prioritized, evidence-backed codebase improvements                          |
| Learn from how actual work was performed                  | [Retrospective](playbooks/retrospective.md)                                                  | Evidence-backed process improvements through `retrospective`                |
| Preserve consequential decision rationale                 | [Context and handoff](references/context-and-handoff.md#preserve-rationale-where-it-belongs) | Accurate decision state and history in the project's owning record          |
| Iterate on UI design or assess fidelity                   | [Specialist routing](references/skill-routing.md)                                            | Existing `interface-first` workflow                                         |
| Check a state machine, verify a promise or investigate model drift | [Specialist routing](references/skill-routing.md)                                    | Scoped model results, counterexamples and applicable implementation evidence |

Consolidate shared causes into one backlog when several inquiries are requested. Keep investigations scoped to their selected questions.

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
- [Post-integration checks](references/coordination.md#post-integration-checks) describes how to scope a manual, delegated or externally triggered inspection.
