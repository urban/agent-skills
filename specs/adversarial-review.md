# Adversarial review: deferred capability and continuation spec

Status: deferred design draft, 2026-12-04. Urban authorized capturing the discussion for future work. Implementation of adversarial review is explicitly deferred. This document records intent and researched options; it does not approve a particular design or authorize execution.

## Purpose and settled scope

Urban wants a future adversarial review process that independently challenges a change, tests the author's assumptions, and produces actionable findings supported by evidence. Preserve the distinction between reviewing defects, verifying behavior, assessing merge risk, and authorizing a merge. A clean findings list or passing checks alone does not establish all four.

The immediate request is to save this continuation spec and assess the existing code-review guidance for useful improvements. Strengthening that existing guidance does not implement or approve the future adversarial process described here.

Settled decisions and constraints:

- Do not implement adversarial review under this assignment. Do not create or activate a new review skill, reviewer orchestration, service, bot, or live review run.
- Merge-risk assessment is a distinct capability with its own [separate specification](merge-risk-assessment.md). Its dimensions, scoring, evaluation, and merge-policy implications do not belong in this review contract. Neither capability automatically invokes the other.
- PR opening is already a separate [Work Mode playbook](../skills/work-mode/playbooks/open-prs.md), supporting user-requested single PRs and stacks. It ends after correctly opening the PRs with actual verification evidence.
- Monitoring, shipping/merging, and autonomous delivery were deferred because Urban wants satisfactory review in place first. They remain separate capabilities; this spec grants no authority to implement or execute them.
- Preserve explicit activation, existing project/host rules, settled user decisions, and actual authorization. A favorable review cannot grant permission to merge, push, publish, deploy, or change unrelated work.

## Existing ownership and adjacent work

The [Work Mode entrypoint](../skills/work-mode/SKILL.md) currently excludes adversarial review from its PR-opening capability. Its [codebase review playbook](../skills/work-mode/playbooks/codebase-review.md) examines existing code quality and ease of change; it explicitly distinguishes that work from reviewing a particular PR or diff. Preserve that boundary rather than quietly replacing a codebase audit with patch review.

The existing [Correctness by Construction draft and handoff](correctness-by-construction-draft-handoff.md) also originated in discussion of independent review. It records a separate proposed principle and integration work. Reuse relevant rationale without treating that draft, its proposed integrations, or this spec as accepted review policy.

The future review capability's location and integration points are undecided. The choice to keep PR lifecycle playbooks inside Work Mode does not settle whether adversarial review should be another playbook or a focused sibling skill.

## Research retained from the discussion

These sources were inspected as reference material, not invoked as workflows. Their autonomy grants, tools, model choices, and mandatory delegation patterns are not adopted.

| Source | Useful idea | Limit or unresolved choice |
| --- | --- | --- |
| [Theo's review loop](https://github.com/t3dotgg/tstack/blob/main/skills/sol-loop/SKILL.md) | Bounded review rounds, stable finding identities, evidence-backed acceptance or disagreement, and renewed checks when behavior changes. | Its fixed model, severity rules, round budget, and orchestration are options to assess, not settled choices. |
| [Theo's Council](https://github.com/t3dotgg/tstack/blob/main/skills/council/SKILL.md) | Independent perspectives can expose disagreements and different failure hypotheses. | Multiple providers or reviewers are not yet required. A generic reviewer score does not establish correctness. |
| [Lauren's Shipping](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/shipping.md) | Non-author behavioral verification per PR; evidence must cover the code that would land. Stack dependencies affect whether prior evidence remains applicable. | The verification idea may inform review. Its shipping workflow, tools, and merge authority are outside this assignment. |

## Candidate future behavior

The following is a proposed starting contract for the future design discussion. It is not an implementation plan or approval to build it.

### Review inputs and boundaries

Identify the requested outcome, accepted behavior, exact change/base or revision range, relevant project constraints, known findings, and available verification. For a stack, distinguish each incremental PR from the aggregate work package. Preserve unrelated working-tree changes and existing human decisions.

The review should challenge assumptions and follow effects beyond changed lines where necessary to establish a concrete claim. Useful targets include caller contracts, authoritative state, hidden dependencies, failure and recovery behavior, resource lifetimes, concurrency, permissions, persistence, and irreversible effects. Select the actual questions rather than manufacture an exhaustive checklist for every change.

Review may consume an independently requested merge-risk report as context, but defect findings remain independently supported claims. A risk rating is not proof of a defect, and finding no defect is not an estimate of merge safety. No mandatory review/risk/monitoring pipeline is implied.

### Evidence and findings

Return concrete failure mechanisms and consequences, locations in the reviewed revision, evidence already obtained, remaining uncertainty, and the least costly useful check or repair. Distinguish a demonstrated defect, a plausible but unproven concern, a checked-and-cleared case, a disagreement, and inaccessible evidence.

Where a consequential claim depends on a runtime fact, use a focused test or reproduction of the real relevant composition when available and authorized. Source inspection can establish structural issues; it cannot be reported as an executed behavioral check. A passing test proves only the behavior and conditions it covers.

If repair is separately authorized, evaluate findings against the actual code before accepting or declining them. Preserve reasons and evidence across rounds and keep fixes within scope. Review-only requests stay read-only. The final design must define a bounded stopping policy and how unresolved disagreement returns to the owner.

How to achieve enough independence from the author remains a design decision. A separate agent, model, or provider alone does not prove independence or correctness. Reviewers should receive the accepted intent, constraints, source, and relevant evidence without being steered to ratify the author's conclusion.

### Result and incomplete outcomes

The result should identify what was reviewed, what evidence applies, findings and dispositions, missing evidence, and any precise owner decision. Keep “review completed,” “behavior verified,” “risk assessed,” “required approval obtained,” and “merge authorized” distinct.

Unavailable reviewers, failed tools, time or round limits, inaccessible dependencies, conflicting findings, and an unverified changed revision must produce an honest partial result. Neither silence nor budget exhaustion is approval. Preserve useful completed evidence and name the dependent work that remains; do not label the whole package ready because one PR passed.

## Proposed acceptance and evaluation for a future implementation

These criteria describe what a later approved implementation should demonstrate. Saving this spec satisfies none of them by itself; the final design may refine them.

- **AC-01 — Scope and provenance:** a review identifies the exact inspected change and intended outcome, preserves unrelated edits, and distinguishes incremental and aggregate scope for a stack.
- **AC-02 — Consequential findings:** representative cases produce actionable failure mechanisms grounded in inspected code or observed behavior, with evidence limits stated. Unsupported speculation is not presented as a proven defect.
- **AC-03 — Honest verification:** reported runtime proof was actually executed against the relevant composition and revision; failed or unavailable checks remain visible.
- **AC-04 — Useful challenge:** an adversarial pass can detect an incorrect author assumption, evaluate disagreement with evidence, and stop without forcing agreement or growing scope to appease reviewers.
- **AC-05 — Evidence freshness:** material behavior/base/dependency changes trigger a reasoned reassessment of affected evidence. Passing evidence for one head or stack tip is not silently applied to every other revision.
- **AC-06 — Safe partial results:** missing access, reviewer failure, bounded-run exhaustion, and unresolved disagreement preserve completed work without producing a favorable verdict by default.
- **AC-07 — Authorization and separation:** review success never grants new authority or starts merge-risk assessment, monitoring, merging, deployment, or autonomous delivery implicitly.

Evaluate with a bounded set of representative changes before relying on the process. Include real defects, clean changes, indirect consumer breakage, deceptively small state/concurrency changes, incomplete evidence, and interacting PRs. Include cases where an apparent defect is disproved to assess false alarms as well as missed consequential problems.

Record the baseline reviewer judgment, evidence, observed misses and false alarms, scope, and limitations. Repeated agreement, a polished explanation, a green suite, or a generic review score does not establish review quality. Any automated approval or merge policy belongs to a separately authorized design, not this review deliverable.

## Decisions to resume later

| Unresolved decision | Why it matters |
| --- | --- |
| Capability location and callers | Decide playbook versus sibling skill, and where patch review, codebase review, and PR lifecycle procedures call it without duplicating contracts. |
| Meaning of independence | Decide what context, author separation, reviewer composition, or model diversity is useful and feasible under host policy. |
| Review scope and bounded loop | Decide entry conditions, severity/disposition semantics, permitted repairs, stop conditions, and treatment of persistent disagreement. |
| Evidence freshness and stacks | Decide when revised behavior, dependencies, base changes, or interactions require renewed review and verification. |
| Evaluation | Choose representative cases, expected outcomes, and evidence of useful defect detection without prescribing a reviewer count or tool stack prematurely. |

To resume, recover Urban's current intent and authorization, read the relevant owning entrypoints in full, follow their guidance, and load only supporting resources required for the selected assignment. Recheck the current library and source references before making design claims. Return proposals and evidence to the owner; do not treat this deferred document as a go-ahead to implement the process.
