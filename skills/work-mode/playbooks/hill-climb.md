# Hill Climb

## Entry conditions

Use only when the user explicitly selects hill climbing and authorizes refactoring within a named scope. Recover the capability and callers, project instructions, accepted behavior, current source, relevant existing checks, and authority for changes. A general request for idiomatic code, a review finding, or routine execution does not activate this playbook.

## Procedure

1. **Define improvement and the stopping point.** Pick one observable improvement and an inspection or measurement that can compare candidates to the baseline. For structural work, name the concrete caller or maintainer burden that should disappear. Identify guardrails for the relevant observable behavior and runtime semantics, plus the focused checks that can expose a regression. Set a target or completion criterion and a bounded attempt, time, or effort budget. Reuse the user's limits and resolve routine choices from the project. If improvement or preservation cannot be evaluated meaningfully inside scope, report the gap before attempting that part.
2. **Read the guidance for the target.** For an Effect idiom or ownership target, read [Effect Best Practices](../../effect-best-practices/SKILL.md) in full, follow its applicable guidance, and read only the leaves and topics needed. Supply the capability, installed version, present escape or ownership problem, caller contracts, intended improvement, and verification bar. Use its judgment to decide which boundaries are justified and which can be removed or consolidated. For example, inventory avoidable runtime execution inside one capability and confirm where the application actually owns execution. Follow the installed package guidance for API facts.
3. **Establish a baseline.** Record the starting revision or diff, the observed criterion and relevant callers, and the actual focused results. Use the same conditions for candidate comparisons. Separate pre-existing failures from regressions and preserve a passing guardrail for any behavior whose preservation is necessary to accept a candidate. Isolate candidate edits so rejecting one cannot overwrite unrelated work.
4. **Try one coherent change at a time.** Name what it should improve, make the smallest useful candidate, assess it against the same criterion, and run the applicable focused checks. Keep it only when the observed improvement holds without weakening the guardrails or moving the same burden somewhere else. Restore only the candidate's edits on failure or lack of improvement. Start the next round from the latest accepted result. Treat a newly discovered defect as separate from the refactoring criterion and handle it only within existing scope.
5. **Stop and verify.** Stop when the criterion is met, no credible improvement remains, or the budget is exhausted. Keep the best verified state, which may be the baseline. Finish through [Execute's verification and closeout](execute.md#verify-and-finish), including Simplify Tests if test evidence changed. Check the cumulative result against the frozen behavior and the project gates.

## Result

Return the baseline and final observations, accepted changes, why any material candidate was rejected, checks and limits, and the reason the loop stopped. A count can locate candidates. The acceptance criterion must capture what got easier or safer for callers or maintainers.
