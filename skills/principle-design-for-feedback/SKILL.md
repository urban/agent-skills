---
name: principle-design-for-feedback
description: Choose evidence that reveals whether a change to software or a working practice had the intended effect. Use when deciding what to observe, which rationale to preserve, or whether a safeguard earns its cost.
disable-model-invocation: true
---

# Design for Feedback

**What could show that this decision was wrong, and who could act on that evidence?** Make it possible to improve both the work and the way it was done.

## Rules

- Prefer the earliest affordable observation that can distinguish success from a plausible failure. Keep the part that could fail in view. A parser test can catch invalid syntax while still missing a flag that the command never forwards.
- Preserve the reason a future maintainer would otherwise have to guess. Include the constraint that ruled out the obvious alternative and what would justify revisiting it when that matters. Use the record closest to the decision.
- When a mistake recurs, find out why the existing safeguard missed it. Prefer making the mistake impossible or directly detectable. A clearer instruction helps only when judgment or discoverability is the issue.
- Judge a process change by what happens the next time the same decision arises. Look for misses, useful catches and valid work it impeded. Narrow or retire a costly practice when a simpler one preserves its benefit.

## Constraints

- Keep evidence proportionate to the decision and available to the responsible owner. Respect confidentiality, access limits and the user's control over what gets recorded.
- One serious miss can justify action. Establish a common cause before applying a local lesson across projects. A missing report may mean there was no opportunity to observe the behavior.
- This judgment creates no requirement for extra logs, telemetry, reports, review gates or approval rounds.

## Gotchas

- An agent can satisfy a checklist without testing the disputed assumption. Ask what outcome would have changed its conclusion.
- A check that rejects every change catches every defect. Include a legitimate case that must still work when evaluating the remedy.
