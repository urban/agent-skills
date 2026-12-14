# Investigate design rationale

## Entry and inputs

Use after reading the owning `why` entrypoint when the question concerns motivation, alternatives, constraints, or tradeoffs. Inputs are the decision/question, relevant revision, available implementation context, and accessible history or decision records. Existing `how` findings may supply the mechanics; a separate `how` invocation is not required.

## Procedure

1. **Anchor the decision.** Identify the concrete structure, behavior, or relationship being explained. Read enough current code and supplied findings to distinguish what exists from a proposed design. Use conversation context for the user's reason for asking and preserve settled choices.
2. **Follow the record.** Start with the owning decision record and changes that introduced or reshaped the behavior. Use the following sources as needed.

   - Read the introducing commit body and diff together. For Git, `git log --format=fuller -- path` can locate candidates and `git show REV -- path` can confirm what changed. Follow related revisions across renames, squashes, reverts or later replacements where relevant. A last edit can be a mechanical move.
   - Follow explicit task, review and revision references into permitted session history using supported tools or supplied records. Read the relevant exchange and its resolution. Look for a constraint, rejected approach, human correction or deliberate deferral that explains a choice the diff leaves open. Proximity in time is insufficient to tie a conversation to a change.
   - Check which proposal was accepted and which behavior actually landed at the requested revision. If a session documents an intention that the change did not implement, explain the discrepancy. A later fix can reveal a consequence without establishing original intent.

   For example, a commit body may say a default stayed unchanged for existing clients. A later discussion might propose changing it after migration. Until a decision or change confirms adoption, report the migration as a condition for reconsideration.

3. **Separate the evidence.** Establish what was decided, by which source, under which constraints, and whether it was later superseded. Keep author's statements distinct from your inference. Compare the recorded design with current code, retaining differences rather than choosing the neater account.
4. **Explain tradeoffs.** For consequential decisions, identify gains, costs, and assumptions. Cover documented alternatives where available. A present comparison can clarify a consequence, but label it as analysis, state its assumptions, and do not imply it was considered historically. Distinguish observed effects from expected ones and unverified performance claims from measurements.
5. **Make relationships visible.** Use a diagram when it clarifies the decision: dependency/ownership differences, failure handling, a constrained flow, or a short decision timeline. Label current implementation, recorded alternative, and hypothetical comparison distinctly. Cite the sources supporting the relationship and rationale; the picture must not make an inference appear explicit.
6. **Return the answer with its limits.** Lead with the strongest supported reason. Include material tradeoffs, uncertainty, and known unknowns near the associated claims. If the record cannot answer why, say so and offer only the clearly identified inference the available evidence supports.

## Completion and stopping

Complete when the relevant decisions and consequential tradeoffs have a source-backed account, or when the available record's limits are clear. No mandatory document layout or exhaustive history is required.

Stop a search branch when the relevant accessible records are exhausted or additional searching is unlikely to resolve its named question. Return missing sources and why they matter. Continue independent branches; do not block the whole answer on inaccessible discussion or fill gaps with invented motives. End at explanation unless the user separately requested another kind of work.
