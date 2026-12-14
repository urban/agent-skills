# Project retrospective

Use to investigate a development question across changes or sessions in one authorized project. Start from the complete [Retrospective entrypoint](../SKILL.md) and follow its comprehensive workflow. Use this procedure for the project analysis within that workflow. Reuse existing reads and return one result.

## Establish the scope

Identify the project, question, relevant behavior or practice, accepted constraints, requested range and permitted audience. Use [Recover development history](../references/historical-evidence.md) to determine available sources and coverage. A single repository may contain distinct projects. Respect the boundary the caller intended.

## Trace the work

1. **Start with a concrete outcome.** Pick a failure, successful intervention or material decision. Follow the originating task and relevant session to the actual change and verification. Also work backwards from fixes, reverts, reviews and CI. Include problems the original agent missed.
2. **Reconstruct the decision.** What did the agent know at the time? Compare the accepted behavior, applicable project conventions, guidance actually used and evidence available before integration. Separate the original action, later correction and verified result. An exercise performed while authoring a rule can demonstrate feasibility. Credit the rule with influencing later work only when the evidence connects it to that decision. Preserve unresolved disagreements.

   If the cause depends on a disputed design reason, read the complete [Why entrypoint](../../why/SKILL.md), follow its read-only guidance and read only the supporting resources needed for the question. Supply the goal, project and revision, observed behavior, accepted decisions and reasons, permitted sources and audience, and evidence already recovered. Ask which constraint motivated the change and whether it still applied. Use the returned recorded reasons, inferences and gaps to refine the explanation. Resume the project analysis here.

3. **Test for recurrence.** Group distinct opportunities by the mechanism that caused the outcome. Look for a comparable success, deliberate exception or change in requirements. Explain what distinguishes it. If only one consequential miss is supported, say so. A repeated symptom alone cannot establish a repeated cause.
4. **Choose the owner.** Prefer removing an invalid path through project design or types, or exposing it with a focused test, lint rule or script. For a judgment gap, distinguish missing guidance, poor routing and a decision that failed despite relevant guidance. Keep the remedy local when it depends on a project convention. Flag a possible shared issue for comparison only within authorized scope.

## Return and stop

Use the entrypoint's ranked result. Connect each supported cause to representative evidence, counterexamples and the smallest useful change. Say what could be removed, who owns the change and which future case should reveal whether it helped. Separate verified repairs from proposed prevention.

Stop when the bounded question is answered or evidence runs out. With only Git evidence, report the observed changes and recorded reasons. Leave agent behavior unknown where the record cannot establish it. Return the coverage and gaps even when there is no recommendation.

When contributing to a process retrospective, return a minimal, safe comparison to that caller. Keep private source references with the project and leave shared ranking to the caller.
