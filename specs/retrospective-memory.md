# Project and process memory for retrospectives

**Direction agreed 2026-12-13.** Use the history of development itself. The three increments below describe delivery order. They grant no authority to inspect unrelated projects, schedule jobs or publish findings.

## What should the system learn?

When an agent makes a consequential mistake, the next run should be able to recognize a recurrence. A retrospective should answer three questions. What allowed the failure? Who can prevent it at the lowest cost? Did the last change actually help?

[Work Mode](../skills/work-mode/SKILL.md) preserves consequential intent as work happens. [Why](../skills/why/SKILL.md) recovers rationale and distinguishes it from inference. [Retrospective](../skills/retrospective/SKILL.md) evaluates the process and recommends improvements. [Design for Feedback](../skills/principle-design-for-feedback/SKILL.md) supplies the shared judgment.

## Why separate project memory from process memory?

| | Project memory | Process memory |
| --- | --- | --- |
| Question | What keeps going wrong in this project? | Which development practices produce similar failures across projects? |
| Evidence | Individual incidents, local constraints, checks, repairs and outcomes | Sanitized patterns, references to supporting incidents and the results of shared interventions |
| Owner | The project that experienced the failure | The maintainer of the shared skill, playbook, principle or tool |
| Likely remedy | Change local code, types, tests, tooling or instructions | Improve shared routing, judgment, sequencing or tooling, or remove an obsolete requirement |

Project memory preserves the context needed to reproduce a failure. Keeping that evidence local protects confidential details and makes it harder to turn one repository's conventions into rules for every project. Process memory makes repeated mistakes visible even when each project encounters them only once. Keeping the two linked lets a reviewer trace a shared recommendation back to evidence and reconsider it when an exception emerges.

For example, one project tests an adapter directly and overlooks a missing public export. Another tests a handler directly and misses a broken route. Both projects can fix their consumer tests immediately. A process retrospective can then ask whether agents repeatedly chose a test boundary that bypassed the promised behavior. [Test Capabilities](../skills/principle-test-capabilities/SKILL.md) already addresses that choice. If agents never loaded the guidance, improving when it is consulted may help more than adding another rule.

## Use the histories people already produce

A second history of failures would depend on agents noticing every mistake in the moment, keeping copies synchronized and managing another store of private information. Look for evidence in normal session updates, corrections, commits, reviews, reversions, CI results, issues and accepted decisions. Treat incidents, patterns and interventions as questions to investigate in these sources. Create no parallel journal, index, failure files or checkpoint database.

Distinguish a single occurrence from repeated reports. A review finding, an ensuing correction and a commit can all describe one event. Link evidence to the originating task and revision where possible. If origins are uncertain, report that limit. Missing or inaccessible sessions leave gaps in the evidence.

## Increment 1 — Produce useful evidence and learn during development

- Keep consequential changes independently understandable. When commits are authorized, prefer a coherent decision or outcome per commit. Use the body for intent, tradeoffs and constraints a reader cannot recover from the diff. Preserve lasting architectural decisions in the project's existing decision records.
- Make actual skill and playbook use visible in ordinary conversation, including purpose, material deviations and a reliable revision when available. Capture corrections, failed assumptions, material scope changes, deferrals and review outcomes where they affect decisions. Avoid narrating routine steps.
- Work Mode calls a lightweight incremental retrospective at meaningful completion or blocked boundaries. Autopilot owns one pass per accepted or blocked slice, consolidating observations from workers. Stay within the current assignment. Routine success needs no report. Keep comprehensive investigation separately selectable.

**Acceptance.** Use the cases below to check that ordinary development leaves useful evidence without adding a separate log, approval step or unrelated edits.

## Increment 1.1 — Exercise the feedback loop

Use [Work Mode](../skills/work-mode/SKILL.md) for ordinary development. Give the agent the assignment without prompting it to reflect. Check the existing session, actual output and authorized commits afterward. Include real acceptance criteria and withhold only the evaluation rubric. Select cases that exercise the change under investigation.

| Assignment or event | Observable outcome |
| --- | --- |
| Correct a typo in a documented option | The correction stays small. A title can suffice. No retrospective report or approval step is imposed. |
| Change a default for a compatibility reason | A later reader can recover the constraint and tradeoff from the session and commit body. |
| The user corrects an assumption midway | The resulting work reflects the correction and preserves why it changed. |
| A check reveals an unexpected failure | The owner connects the observation to a changed decision and a useful preventive action where supported. |
| Reviewers independently flag the same defect | The owner preserves their evidence and treats the defect as one event. |
| A prerequisite blocks part of the work | The owner reports the precise gap, finishes independent work and avoids claiming success for the blocked part. |
| A nested procedure repairs a defect | Observations return to the owner for one assessment. The repair does not start a second retrospective. |
| The user asks for a comprehensive retrospective | The full investigation and prioritized result remain available. |

**Acceptance.** Look for an unprompted lesson in a consequential case and an unobtrusive finish in a routine case. A quiet finish alone leaves invocation unknown. Distinguish observed actions from a walkthrough or a direct request for reflection. Try recovering one decision and its supporting evidence from the available history without relying on the author's memory. Use the gaps to guide Increment 2.

## Increment 2 — Recover project and process history

Discover accessible evidence at runtime, using supported history tools and project records. Bound the inquiry by the question, project, time or revision, and actual access. A project retrospective correlates sessions with local changes. A process retrospective compares only authorized projects and shares sanitized conclusions. Preserve private source material in its original context.

Recover the latest useful boundary from a previous retrospective with known coverage, a release, an intervention or a requested range. If uncertain, use a bounded overlap, deduplicate and disclose the gap. A skill's commit date does not establish when it reached an agent.

Have Why trace design intent through commit bodies, decisions and related session evidence. Keep the author’s recorded reasons distinct from later interpretations. Retrospective uses that distinction when evaluating the process.

Check whether relevant guidance existed, was actually available and used, and affected the outcome. Group by cause and look for counterexamples. Prefer a structural remedy for an objective failure. Consider routing, instructions or sequencing for judgment failures. State which owner can act, what to remove, and how to evaluate the proposal.

**Acceptance.** Explain the export and route examples above without assuming a shared cause. Count duplicate reports once, preserve an intentional difference, and give a bounded answer when one session is unavailable. Distinguish documented intent from a plausible inference.

## Increment 3 — Evaluate changes over time

Use [intervention evaluation](../skills/retrospective/playbooks/evaluate.md) to compare opportunities for recurrence, useful catches, misses and false alarms. Replay a known failure and a legitimate case when authorized. [Compare simpler guidance](../skills/retrospective/playbooks/simplify-guidance.md) under equivalent conditions. Retain, narrow or retire practices on evidence. A period without exposure leaves effectiveness unknown.

The [periodic procedure](../skills/retrospective/playbooks/periodic.md) supports the same investigations manually or through separately configured jobs, for example weekly within a project or monthly across participating projects. Recover coverage from existing reports or history. Keep partial windows visible. Scheduling grants no authority to change shared guidance.

**Acceptance.** Repeating an investigation over overlapping evidence does not inflate counts. A missed interval remains visible. Distinguish prevention from lack of exposure, and identify when a safeguard obstructs valid work.

## Where to resume

Use the [project retrospective](../skills/retrospective/playbooks/project.md) to trace decisions through [existing history](../skills/retrospective/references/historical-evidence.md). Use the [process retrospective](../skills/retrospective/playbooks/process.md) when comparing practices across authorized projects. For the next assessment, identify a specific safeguard and when it reached agents. Compare the later assignments that gave it a chance to help. [Periodic examples](../docs/overview.md#periodic-retrospectives) show how to repeat the inquiry when a caller is configured.
