---
name: retrospective
description: Learn from development evidence. Select a short pass on current work, a comprehensive investigation, a project retrospective across sessions or a process retrospective comparing authorized projects. Evaluate process changes or resume a periodic inquiry from prior coverage.
disable-model-invocation: true
---

## Rules

- Investigate the cost of understanding, changing, coordinating, and verifying actual work. Use standards to inform judgment, not as a process scorecard.
- For a comprehensive retrospective, discover and read every available `principle-*` skill and its bundled instructional resources in full using the procedure below.
- Separate observed friction, causal hypotheses, and expected benefits. Use recorded timings/counts when available; measured speed claims require measurements.
- When proposing changes, make subtraction explicit and name obsolete instructions, duplicate gates, workarounds, handoffs, or misleading examples to remove, their supported replacement, and useful practices to preserve.
- When judging a safeguard, distinguish availability, selection, use and effect. A file read shows access. Look for a decision or action that applied the guidance and an outcome that tested it. If the record is silent, leave use unknown. Call a step skipped only with evidence it was applicable and omitted. A run with no opportunity to catch the problem leaves effectiveness unknown.
- Prefer structural prevention for objective recurring mistakes. Use prose for contextual judgment rather than adding another reminder by default.

## Constraints

- A retrospective request alone does not authorize code/tooling changes, deletions, tracker mutations, shared-skill edits, or new acceptance gates. Honor implementation authorization already given without adding confirmation rounds.
- Keep the inquiry bounded to the requested work. Inspect code or tooling to resolve a cause question; do not initiate a whole-codebase audit merely because source or history is available.
- Do not infer delays, motives, or process history from source code alone, or promote one incident into a universal rule.
- Reuse existing evidence and tools. Broad suites, live models, new benchmark infrastructure, and orchestration layers require a concrete need.

## Choose the scope

- **Incremental.** When explicitly called for a short pass on the current assignment, follow [Learn from the current assignment](playbooks/incremental.md) and return. Use only the evidence at hand. Skip the comprehensive discovery, workflow and backlog below.
- **Comprehensive.** Use the requirements, workflow and deliverables below for a requested retrospective unless a short pass was selected. For one assignment, use its existing evidence. For a broader inquiry, select one of the following procedures by the question. Apply it while framing the work and explaining causes, then finish the same workflow once.
  - **Project.** For history across sessions or changes in one project, read and follow the [project retrospective](playbooks/project.md).
  - **Process.** For a comparison across authorized projects, read and follow the [process retrospective](playbooks/process.md). Never widen a single-project inquiry just because the practice might be shared.

For a periodic inquiry or retry, read and follow [Run a periodic retrospective](playbooks/periodic.md) to establish coverage and return one result through the selected comprehensive procedure. The caller controls scheduling.

When asked whether a change helped or a practice still earns its cost, follow [Did the change help?](playbooks/evaluate.md) within the comprehensive workflow. Include its [guidance comparison](playbooks/simplify-guidance.md) for a proposed simplification or removal. Incorporate the conclusion into the same ranked result. Routine incremental passes stay within the current assignment.

## Requirements

Use the intended result, constraints, project instructions, accepted decisions, actual outcome, and available development evidence: conversations, task/session records, tool results, diffs, checks, handoffs, corrections, and user feedback. Infer routine scope from context; ask only for a material unresolved choice. Missing history supports a limited retrospective, not a fabricated account.

When the question reaches beyond the supplied work, read and follow [Recover development history](references/historical-evidence.md) while framing the inquiry. State which projects, sources and intervals the findings cover, including gaps and uncertain matches. Preserve enough context for a later inquiry to resume without counting the same event twice.

Principles are required inputs; select other standards only for the cause being investigated. These references provide judgment, not authorization to execute implementation workflows.

| Standard | Read when |
| --- | --- |
| [architecture](../architecture/SKILL.md) | Module depth, state ownership, contracts, dependencies, or composition need examination. |
| [typescript-best-practices](../typescript-best-practices/SKILL.md) | TypeScript readability, domain representations, inference, or failures matter. |
| Optional external `project-hygiene` | Module ownership, initialization, compiler or analyzer policy, or diagnostics matter in any language. |
| [effect-best-practices](../effect-best-practices/SKILL.md) | Effect capability, lifetime, failure, replay, or evidence decisions matter. |
| [principle-test-capabilities](../principle-test-capabilities/SKILL.md) | Test boundaries, production composition, substitute fidelity, or verification cost matters. |

Read the selected linked entrypoints in full and follow their applicable guidance and required leaves. Links resolve relative to this file within the installed pack, including when invocation metadata hides a skill from the catalog. Inspect linked files and symlinked directories before reporting a skill missing. For the optional external skill, use an available project/host reference with a stated relative base; report unavailable guidance and its effect. Use additional project-specific skills where relevant; verify API facts against installed guidance/source when those facts affect a recommendation.

## Workflow

1. **Establish scope and read principles.** Read project instructions. Discover all sibling skill directories named `principle-*` in this pack and additional available principle skills through project/host references with stated relative bases, including catalog entries whose skill name starts with `principle-`. Include symlinked skill directories and resolve their actual files. Use host discovery and bounded filesystem inventory; do not stop at this skill's immediate parent or a hard-coded list. Read each complete `SKILL.md` and all its bundled instructional resources, following local instruction links. Metadata, excerpts, summaries, or a prior agent's account do not substitute for full reads. Deduplicate aliases, not distinct principles. If output is truncated, retrieve the remainder. Name inaccessible material as a gap; do not claim the required principle reading is complete while anything remains unread.
2. **Frame the completed work.** Identify the intended result, constraints, available evidence, and actual outcome. Sketch only the sequence needed to explain consequential decisions. Separate a completed slice from unfinished work and name missing history. Use relevant checks, corrections and prior decisions in existing history. Trace repeated reports to their originating runs. Identify earlier safeguards that had an opportunity to catch the problem and what happened.
3. **Find recurring effort and effective practices.** Trace orientation, information access, editing, feedback, diagnosis, verification, coordination, and human steering. Look for repeated rediscovery, misleading examples, expensive/noisy tools, unnecessary waits or handoffs, setup/reset friction, and repeated checks without a relevant change. Retain what helped; do not invent velocity measurements.
4. **Explain causes.** Distinguish symptoms from causes and observations from hypotheses. Inspect relevant code, commands, configuration, or guidance where needed. Check whether a useful capability already exists but was undiscoverable or unwired before recommending a replacement. Prefer a few grounded proposals over speculative process redesign.
5. **Propose durable changes.** Prioritize recurring issues and consequential misses. For an objective failure, prefer removing the invalid path through architecture or types, then consider a lint rule, focused test, script or existing verification tool. For a judgment gap, identify the decision, owning project instruction, skill, playbook or principle and a contrasting case where the rule should stay silent. Keep local fixes local. Identify obsolete guidance to remove and necessary gates to preserve.
6. **Rank interventions.** Identify each proposal's owner: project code/tooling, project guidance, shared standards/skills, or coordination practice. Rank recurring benefit and change relevance against effort, migration risk, ownership cost, and confidence. State what subsequent work would show if the change helped. Use a bounded experiment when the cause or remedy is uncertain; a new harness, platform, or orchestration layer needs evidence that simpler mechanisms are insufficient. Respect the agreed scope.
7. **Close the feedback loop.** Where past interventions are relevant, distinguish new occurrences from repeated accounts of the same event. Use the evidence to assess what changed, what remains uncertain and how the next run can test the proposed remedy. Verify authorized improvements and leave other proposals as recommendations.

## Gotchas

- If discovery checks only the current category, it misses principles elsewhere. Inventory available skill roots and read every matching skill and its instructional resources in full.
- If source code becomes the only account of the work, plausible delays and motives become invented history. Cite session evidence or mark the explanation as a hypothesis.
- If every friction point produces another instruction, guidance becomes another source of work. Prefer a supported path that removes the recurring obligation where practical.
- If faster checks stop supporting the same claim, apparent velocity hides lost evidence. Preserve meaningful verification and mandatory gates.
- If a recommendation crosses owners, a retrospective can silently become a policy change. Preserve existing authorization and distinguish proposed, executed, and verified changes.

## Deliverables

Return one prioritized improvement backlog, adapting existing records rather than creating duplicate tracking:

- Scope, revision/session context, available evidence, missing history, all principle skills and instructional resources read, selected standards, and access gaps.
- For each shortlisted proposal: concrete events/results and likely cause; proposed change and supported path; what to delete, migrate, or retain; owner; expected benefit, effort, dependencies, risk, and confidence; evidence already obtained and the focused check or experiment still needed.
- Outcomes of earlier interventions, useful practices to preserve, the recommended next improvement, and how subsequent work could assess it. Distinguish expected gains from measurements and recommendations from changes already authorized, executed, or verified.

If codebase review was also requested, return process evidence for consolidation with its structural findings into one backlog, merging shared causes. A caller retains ownership of any broader outcome and resumes after consuming this result. When used directly, complete the requested retrospective and any improvements already authorized; otherwise end at recommendations.
