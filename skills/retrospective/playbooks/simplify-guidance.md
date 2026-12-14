# Can the guidance be simpler?

Use when deciding whether to remove, narrow or consolidate an instruction, check or handoff. Read the complete [Retrospective entrypoint](../SKILL.md) and apply this comparison within its evaluation of the practice. Keep the same question, scope, evidence limits and caller. Proposing a change confers no authority to edit or disable a control.

## Compare one change

1. **Identify the promise.** Locate the rule, its owner and callers, the failure it addressed and any other mechanism thought to cover it. Check the original evidence. Name the work it costs or obstructs. Similar wording alone does not establish duplicate coverage.
2. **Define two alternatives.** Compare the current path with the smallest credible simplification. Change one condition at a time. Preserve required safety, privacy, review and authorization constraints. Where a requirement must remain, compare simpler ways to satisfy it.
3. **Choose cases before comparing.** Include a known failure or realistic near miss and a valid exception or routine success. State the expected outcome for each, where a regression would be visible and what might improve. Reuse comparable existing runs where possible.
4. **Observe the difference.** If authorized, try both alternatives in isolation under comparable conditions. For agent instructions, use the ordinary entrypoint and equivalent assignments without disclosing the expected procedure. Compare actual decisions, verification and follow-through. For deterministic checks, replay the same inputs against both versions. Keep the live policy intact.
5. **Challenge apparent equivalence.** Check whether another instruction, prior context or a different tool version supplied the missing behavior. Distinguish an observed run, a mechanical replay and an author's walkthrough. If differences could be noise, bound any additional trials in advance. Stop when the decision is supported, execution is unavailable or the limit is reached.

## Decide what to keep

- **Keep** the protection if the simpler version loses a consequential outcome. Identify what the retained step uniquely catches.
- **Narrow or replace** a step that catches real failures but also obstructs valid work. Check that the trigger includes the failure and excludes the legitimate exception.
- **Retire** a redundant step only when a supported path still provides the guarantee for its callers. Name that owner and the evidence for removing the step.
- **Defer** if exposure, comparability or evidence is insufficient. Describe the smallest useful next observation. Silence, a shorter prompt or one convenient success cannot establish equivalence.

Return the decision and its limits to the same evaluation. Include a regression that would justify restoring a removed safeguard. Make only separately authorized changes and verify the resulting behavior before claiming the change worked.

## Example

A proposed shortcut checks whether a patch applies to Git's index and drops the working tree check. With an unstaged edit on the target line, the index check can pass while the destination check detects a conflict. An unrelated edit elsewhere in the file should survive. Keep the destination check where that risk exists. This replay tests the check itself. Whether an agent remembers to run it is a separate question.
