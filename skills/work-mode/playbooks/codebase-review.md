# Review an existing codebase

## Entry conditions

Use for source/contracts/tests/configuration quality, maintainability, simplification, or ease of future changes in a selected subsystem or whole project. The object is the existing codebase, not just a patch. If the request concerns a PR/diff, use [Change Review](change-review.md). For agreement across selected sources use [Reconciliation](reconciliation.md). Neither implies a broader audit.

Work Mode owns this review methodology and its prioritized improvement report.

## Rules

- Investigate the cost of understanding, changing, coordinating, and verifying real work. Use standards to inform judgment, not as a compliance scorecard.
- Discover and read every available `principle-*` skill and its bundled instructional resources in full using the procedure below; do not filter these reads by perceived relevance.
- Make subtraction explicit: identify bad abstractions, obsolete implementations, and misleading examples agents could copy. Name the supported replacement, callers to migrate, and stale exports or guidance to remove. Preserve useful boundaries and required behavior.
- Distinguish source absence, observed failure, missing access, inferred causes, and expected benefits. Static evidence can support structural findings; measured speed claims require measurements.
- Separate demonstrated defects, plausible failure modes and the risks of a proposed remedy. No findings, green checks or an improvement backlog establish readiness to merge.

## Constraints

- Review alone grants no implementation, deletion, tracker mutation, or shared-skill authority. Retain any implementation authorization the user already gave.
- Do not equate unfamiliar code, high churn, file size, package count, or a passing checker with a design conclusion. Follow callers, obligations, and actual behavior.
- Keep investigation bounded to the selected scope. Reuse existing evidence and tools; run focused checks only to resolve a consequential question. Live models, broad suites, and new benchmark infrastructure are not routine review prerequisites.
- Do not copy standards into the review or turn every correction into another instruction. Propose structural prevention for objective recurring mistakes and retain prose for judgment.

## Required reading

Use project instructions, goals, accepted decisions, and the requested project/code scope. Principles are required inputs; other standards are selected by the decision. These references are review guidance, not authorization to execute their implementation workflows.

| Standard | Read when |
| --- | --- |
| [architecture](../../architecture/SKILL.md) | Module depth, state ownership, contracts, dependencies, or composition need examination. |
| [typescript-best-practices](../../typescript-best-practices/SKILL.md) | TypeScript readability, domain representations, inference, or failures matter. |
| Optional external `project-hygiene` | Module ownership, initialization, compiler or analyzer policy, or diagnostics matter in any language. |
| [effect-best-practices](../../effect-best-practices/SKILL.md) | Effect capability, lifetime, failure, replay, or evidence decisions matter. |
| [principle-test-capabilities](../../principle-test-capabilities/SKILL.md) | Test boundaries, production composition, substitute fidelity, or verification cost matters. |

Read the selected linked entrypoints in full and follow their applicable guidance and required leaves. Links resolve relative to this file within the installed pack, including when invocation metadata hides a skill from the catalog. Inspect linked files and symlinked directories before reporting a skill missing. For the optional external skill, use an available project/host reference with a stated relative base; report unavailable guidance and its effect. Use additional project-specific skills where relevant; verify API facts against installed guidance/source when those facts affect a recommendation.

## Procedure

1. **Recover review scope.** Establish project/subsystem, goals or reported pain, relevant revision, accepted decisions, and requested output. Ground the scope in current code. Infer routine scope from available context; ask only for a material unresolved choice. Change history is a lead, not proof of poor design.
2. **Read principles.** Read project instructions. Discover all sibling skill directories named `principle-*` in this pack and additional available principle skills through project/host references with stated relative bases, including catalog entries whose skill name starts with `principle-`. Include symlinked skill directories and resolve their actual files. Use host discovery and bounded filesystem inventory; do not stop at this skill's immediate parent or a hard-coded list. Read each complete `SKILL.md` and all its bundled instructional resources, following local instruction links. Metadata, excerpts, summaries, or a prior agent's account do not substitute for full reads. Deduplicate aliases, not distinct principles. If output is truncated, retrieve the remainder. Name inaccessible material as a gap; do not claim the required principle reading is complete while anything remains unread.
3. **Map broadly, inspect selectively.** Locate product capabilities, ownership, supported entrypoints, dependencies, checks, and representative behavior. A whole-codebase request needs a broad map before choosing deeper investigations; state what remains uninspected. Use reported pain, likely upcoming work, and change history as leads, not proof of poor design.
4. **Trace a representative change.** Follow actual callers, domain decisions, authoritative state, external dependencies, and verification. Look beyond symbol matches when a consequential contract crosses configuration, serialized data, schemas, runtime ordering, third-party code or another consumer. Check the installed dependency version and local patches when its semantics matter; a search finding no callers does not prove there are none. Record where readers reconstruct unrelated internals, repeat obligations, edit scattered policy, or pay for unrelated checks. Ask what the capability does, guarantees, and owns.
5. **Find simpler alternatives.** Consider names, deletion, consolidation, valid-state modeling, deeper modules, clearer ownership, and narrower supported contracts. Identify hidden ordering, recovery, cancellation, or resource obligations. A useful boundary reduces caller knowledge; adding an interface or package alone does not establish that benefit.
6. **[Garden the selected capability](gardening.md) in report-only mode.** Include older code, tests and examples that agents still copy. Distinguish intentionally invalid tests, required compatibility and useful rationale from obsolete paths. For recurring reviews, use previous findings and subsequent fixes, failures and timings where available. Check whether the last improvement held, then prioritize the next source of recurring cost or missed defects. Judge progress by the work saved and failures still caught. A smaller suite alone establishes neither.
7. **Check the recommendation.** Show concrete locations and a small before/after sketch for shortlisted changes. Explain the future change made easier, which complexity disappears, migration obligations, and behavior that must remain. Identify the critical safety assumptions behind the recommendation and trace important failure cases through the actual contracts and consumers. For a consequential uncertain behavioral claim, use the cheapest focused test or reproduction that exercises the real owning code and could expose the failure. If that is unavailable, mark the assumption unproven and name the missing evidence. Static evidence remains sufficient for a demonstrated structural issue; do not require a new harness or live run for every proposal. Distinguish confirmed risks from checked-and-cleared cases and unresolved possibilities; avoid invented likelihoods or damage estimates.
8. **Prioritize and deliver.** Use the [codebase review report](../assets/codebase-review-report.md), adapting an existing project record rather than creating duplicate tracking. Rank recurring benefit and change relevance against effort, migration risk, ownership cost, and confidence. Include code worth retaining and recommend the best next change. Prefer a few grounded proposals over exhaustive speculative redesign; do not invent opportunities to fill categories or construct a complete migration for every candidate. Suggest enforceable prevention using existing tools first. Merge shared causes if a retrospective was also requested.

## Completion criteria

A prioritized, evidence-backed result addresses the requested codebase scope and recommends the next useful change. Whole-codebase coverage includes an initial broad map, with deeper inspected areas and uninspected areas disclosed. Report all principle skills and instructional resources read, selected standards, and any access or evidence gaps, including unproven safety assumptions for shortlisted changes. Expected benefits are not reported as measured gains. Recommendations remain distinct from executed changes.

## Gotchas

- If discovery checks only the current category, it misses principles elsewhere. Inventory available skill roots and read every matching skill and its instructional resources in full.
- If a review reports rule violations without a consequence, it becomes cosmetic migration work. Explain what understanding or change becomes easier.
- If a new abstraction leaves the obsolete path and examples behind, the next agent copies them. Include caller migration and explicit deletion in the same proposal.
- If subtraction removes a real ownership boundary, complexity spreads to callers. Show what disappears and what merely moves.

## Conditional transitions

- A requested process inquiry uses the [Retrospective playbook](retrospective.md) and incorporates its evidence into the same backlog; do not initiate it merely because history exists.
- If the user already authorized fixes, continue with the covered changes and focused verification; a ranked backlog alone does not fulfill that request. Otherwise report proposed next work without creating tickets or implementing it.
- An uncertain remedy may warrant a [bounded experiment](prototyping.md). Consequential contract changes use [specification](specification.md), and engineering rationale follows [project decision records](../references/context-and-handoff.md#preserve-rationale-where-it-belongs), preserving accepted choices and authority.
