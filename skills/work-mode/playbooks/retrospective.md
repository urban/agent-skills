# Learn from development work

Use the incremental path for routine development closeout. For a requested retrospective, start with the [comprehensive path](#comprehensive-retrospective) unless the caller asks for a short pass. Use one path per inquiry.

## Incremental retrospective

At a development boundary, the owner reads the complete [Retrospective entrypoint](../../retrospective/SKILL.md), follows its incremental guidance and reads only the [incremental playbook](../../retrospective/playbooks/incremental.md) as supporting material. Reuse complete reads still in context. Supply the goal, current result or blocker, accepted decisions and reasons, authorization, and relevant session, check and reviewer evidence. Ask what this work taught us that could improve the next attempt.

Fold a supported lesson into the normal response if useful. Otherwise continue quietly. If a defect changes the result, resume authorized work and renew affected checks and required review. Update the same assessment without starting another pass for the repair. Respect existing limits and report remaining blockers. Return to the caller here.

## Comprehensive retrospective

### Entry conditions

For one occurrence of a recurring inquiry, pass the caller's scope, cutoff, prior coverage, limits and permitted destination to Retrospective. Follow its [periodic procedure](../../retrospective/playbooks/periodic.md) within the comprehensive call below. This path does not create or reschedule a job.

Use when asked to understand how actual development work was performed and identify improvements to its execution, coordination, tools, guidance, or feedback. Inputs can include conversation, task/session records, tool results, diffs, checks, handoffs, corrections, and user feedback. Source code alone cannot establish a process history.

For a historical question, pass the project or authorized project set, audience, intervals, relevant sources and known gaps alongside the goal, actual result, settled choices, reasons and permissions. Ask which causes recur, which exceptions should remain and who can prevent the next failure. Follow [Retrospective's scope selection](../../retrospective/SKILL.md#choose-the-scope) during the call below. Use its applicable project or process procedure and required resources. For a question about effectiveness, identify the change and what it was expected to improve. Ask for the [evaluation](../../retrospective/playbooks/evaluate.md) within that inquiry, including cases it missed or hindered. Incorporate its coverage and safe findings into one prioritized result. Return remaining authorized work to the caller.

### Procedure

1. **Frame the work and evidence.** Recover intended result, scope/constraints, actual outcome, and available session artifacts. Distinguish a completed slice from unfinished work and inaccessible history. Bound the inquiry to consequential events rather than reconstructing every tool call. Include relevant corrections, prior improvements and their results from available history. Identify repeated incidents across runs separately from multiple reports of one incident.
2. **Call the specialist.** Read the complete [Retrospective entrypoint](../../retrospective/SKILL.md), follow its guidance and load the resources it requires, including full principle discovery and reading. Supply the goal, outcomes, settled choices and reasons, scope of permitted changes, session and failure evidence and previous remedies. Ask what to change in the process, tools or guidance and how to evaluate it. Expect ranked, evidence-backed changes and an assessment of prior interventions.
3. **Incorporate the result.** Reconcile the specialist's recommendations with the original goal. Include recurring causes, evidence gaps and outcomes of earlier remedies in the same ranked backlog. Consolidate shared causes when codebase review was also requested. Resume any authorized improvements and preserve how later runs can evaluate them.

### Completion criteria

Recommendations are grounded in the available work evidence, with observations separated from causal hypotheses and expected benefits. State coverage, missing history, useful practices, the recommended next improvement, and evidence needed to assess it. Sparse evidence supports a limited retrospective; it does not justify a fabricated account or a universal rule from one incident.

### Conditional transitions

- A requested structural inquiry adds [codebase review](codebase-review.md) to the same backlog; do not turn process analysis into an automatic audit.
- Investigate uncertain causes/remedies with a [bounded experiment](bounded-prototyping.md) when warranted and authorized.
- Implement improvements only within existing authorization. Shared skills, project guidance, code/tooling, or coordination practices may have different owners and permissions; recommendations do not authorize editing all of them. No automatic tickets, new acceptance gates, or policy changes follow a retrospective.
