---
name: why
description: Investigate why an implementation or architecture took its present shape using decision records, history, discussions, and implementation evidence. Use for design rationale, alternatives, historical constraints and tradeoffs. Trace recorded intent through commit bodies and related sessions and distinguish it from inference.
disable-model-invocation: true
---

# Why

Explain the decisions behind the system, beyond what its current mechanics alone establish. This skill owns rationale investigation, not future architecture design or a teaching sequence.

## Rules

- Trace recorded reasons to the sources that own them: ADRs, design discussions, introducing and later commits, PRs, issues, and relevant first-party records. Use current code to anchor the subject, not to invent its history.
- Distinguish **explicit rationale** recorded by authors from **implicit rationale** inferred by the investigator. Explain the evidence behind an inference and retain uncertainty when presenting or returning it.
- Separate original intent, later decisions, and current consequences. A historical constraint may no longer hold; an observed benefit does not establish why the decision was made.
- Explain consequential tradeoffs: what the decision gains, costs, and assumes, and when those consequences matter. Distinguish alternatives and tradeoffs documented at the time from present analytical comparisons.
- Identify known unknowns and contradictory records, why they matter, and what source or evidence could resolve them. Absence of a record is not proof there was no reason.

## Constraints

- Stay within the authorized project, question and audience. Reuse supplied evidence and consult accessible history only to resolve a specific gap. Keep confidential source details local. Respect missing or restricted records.
- Read-only: inspect records, source, and existing artifacts without changing files, posting messages, or updating decisions. Do not execute application code, tests, builds, services, or experiments to validate a rationale.
- Do not present plausible benefits as recorded intent, commit chronology as causation, or inferred alternatives as options the authors actually considered.
- Do not silently reopen settled decisions, recommend replacement architecture, or manufacture tradeoffs for every minor implementation choice.
- No required ADR, report file, tracker, or separate agent. Missing history limits the answer; it does not authorize contacting people or creating new records.

## Workflow

Read and follow [Investigate design rationale](playbooks/investigate.md) for the decision or architectural relationship in question. Search proportionately and preserve the distinction between evidence and inference throughout.

## Result

Return the supported explanation of rationale and tradeoffs, useful analytical diagrams, source references, and known unknowns. When called by another skill, return the source and revision for each material reason where safe, its status at the time and any uncertainty. Leave judgments about process effectiveness to the caller.

## Gotchas

- A current document may describe a target rather than the deployed architecture. Check its status and the relevant revision.
- A PR can contain proposals that were rejected or superseded. Establish which discussion describes the landed decision.
- A diagram of a hypothetical alternative can look like a historical proposal. Label its status and assumptions directly.
