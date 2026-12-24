# Change Review

**Enter when** the question is whether a particular change meets its intent or introduces a regression. Review before or after integration, with or without a PR. Use [Reconciliation](reconciliation.md) for agreement across sources or [Codebase Review](codebase-review.md) for a broader structural assessment.

**Read** the [Work Mode entrypoint](../SKILL.md), accepted outcome and constraints, actual source, project review guidance, applicable checks and known findings. For project guidance supplied as a skill, read its complete entrypoint, follow it and load only resources needed for this review. Use [coordination](../references/coordination.md) for a delegated or externally triggered assignment.

## Establish independence and scope

1. Establish your role. A non-author in a separate context can review directly. If you contributed to the candidate, route the review to a permitted non-author. If independence cannot be established, return the exact scope and missing requirement to the caller. Report your own checks as author verification and leave independent review pending. A model switch alone cannot establish independence.
2. Pin what is being inspected and what it should be compared with. Avoid disturbing unrelated work.

   | Input | Comparison |
   | --- | --- |
   | Working changes | Specify the baseline and whether staged, unstaged and untracked files are included. Identify the actual snapshot, including relevant new files. Recheck it at return. |
   | Commit or landed range | Compare the intended parent or pre-integration revision with the exact result. For a merge, identify the receiving parent. Inspect individual changes where needed to explain interactions. |
   | Branch or PR | Confirm base and head, inspect the proposed delta from their merge base and identify interactions with the current base. For stacks distinguish incremental changes from the combined result. |
   | Post-integration batch | Use the [caller's range](../references/coordination.md#post-integration-checks). Distinguish defects introduced during the interval from ones still present at its tip. |

## Inspect and return

3. Derive likely failure cases from the accepted contract before relying on the author's explanation. Read the diff in context. Trace affected callers, state, failure and recovery paths beyond changed lines where they affect the claim. Check what worked at the baseline. Separate existing defects and intentional changes from regressions.
4. Evaluate what the evidence actually covers. For test additions or reductions, read the complete [Test Capabilities](../../principle-test-capabilities/SKILL.md) entrypoint, follow its guidance and read only the supporting resources needed to assess whether the changed tests catch consequential regressions. Use focused, permitted checks to settle material uncertainties. Identify what was observed, inferred or left untested.
   When a change may invalidate a checked promise or hide a consequential interleaving, read [Formal Verification](../../formal-verification/SKILL.md) in full and follow only the applicable procedures and resources. Use [call and return](../references/skill-routing.md#call-and-return-within-a-playbook) in report-only scope. Check the actual operations against the model, including new writers or weakened assumptions. Use traces and production evidence to distinguish drift, a defect and an unverified concern.
5. Give each finding a stable identity across passes. Pair its location with a triggering case, failure mechanism, consequence, supporting evidence and smallest useful check or repair. Distinguish a blocking defect or unmet criterion from an unconfirmed concern or optional improvement. On a repeat pass, resolve prior findings against the new revision and inspect changed interactions. Preserve evidence for disagreements and disproved claims.
6. Return the exact scope, independence, findings in consequence order, evidence gaps and whether any blocking issue remains for the caller's criteria. If none were found, state the coverage and limits. Mark missing access, moving inputs, unavailable review or incomplete essential checks as partial. Reassess affected evidence after changes to the candidate, base or dependencies.

**Stop after the scoped pass.** Leave source, refs, external comments and follow-up actions to the owner. A clean review grants no integration authority. [Autopilot](autopilot.md) owns its review budget, repair assignments and acceptance. For separately authorized fixes the caller resumes [Execution](execute.md), preserving the reviewed scope and open findings. An agent that modifies the candidate cannot independently review its own repair.
