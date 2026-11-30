# Investigate design rationale

## Entry and inputs

Use after reading the owning `why` entrypoint when the question concerns motivation, alternatives, constraints, or tradeoffs. Inputs are the decision/question, relevant revision, available implementation context, and accessible history or decision records. Existing `how` findings may supply the mechanics; a separate `how` invocation is not required.

## Procedure

1. **Anchor the decision.** Identify the concrete structure, behavior, or relationship being explained. Read enough current code and supplied findings to distinguish what exists from a proposed design. Use conversation context for the user's reason for asking and preserve settled choices.
2. **Follow the record.** Inspect relevant project decision documents and the changes that introduced or reshaped the target. Follow commit and PR references to their discussions and related issues where accessible. Read the contents rather than treating a link or title as evidence. Search other available first-party records only when they could settle a named gap; do not load an organization's whole history.
3. **Separate the evidence.** Establish what was decided, by which source, under which constraints, and whether it was later superseded. Keep author's statements distinct from your inference. Compare the recorded design with current code, retaining differences rather than choosing the neater account.
4. **Explain tradeoffs.** For consequential decisions, identify gains, costs, and assumptions. Cover documented alternatives where available. A present comparison can clarify a consequence, but label it as analysis, state its assumptions, and do not imply it was considered historically. Distinguish observed effects from expected ones and unverified performance claims from measurements.
5. **Make relationships visible.** Use a diagram when it clarifies the decision: dependency/ownership differences, failure handling, a constrained flow, or a short decision timeline. Label current implementation, recorded alternative, and hypothetical comparison distinctly. Cite the sources supporting the relationship and rationale; the picture must not make an inference appear explicit.
6. **Return the answer with its limits.** Lead with the strongest supported reason. Include material tradeoffs, uncertainty, and known unknowns near the associated claims. If the record cannot answer why, say so and offer only the clearly identified inference the available evidence supports.

## Completion and stopping

Complete when the relevant decisions and consequential tradeoffs have a source-backed account, or when the available record's limits are clear. No mandatory document layout or exhaustive history is required.

Stop a search branch when the relevant accessible records are exhausted or additional searching is unlikely to resolve its named question. Return missing sources and why they matter. Continue independent branches; do not block the whole answer on inaccessible discussion or fill gaps with invented motives. End at explanation unless the user separately requested another kind of work.
