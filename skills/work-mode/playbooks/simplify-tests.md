# Simplify Tests

## Entry conditions

Use for an explicitly requested cleanup of a selected suite or diff, or when [Execute](execute.md#verify-and-finish) calls this pass on an integrated test change with passing focused checks. Read the project instructions, accepted behavior, starting revision or test baseline, current diff and nearby tests, and the relevant check commands and results. In Execute, keep the pass within the changed behavior and its evidence. A standalone request supplies its own scope.

Read the complete [Test Capabilities](../../principle-test-capabilities/SKILL.md) entrypoint and follow its guidance on retention, public boundaries, and evidence. Reuse a full read still in context. Read only the supporting resources needed for the decision.

## Procedure

1. **Start from working evidence.** Reuse the caller's passing focused results or establish a focused baseline for standalone cleanup. If a consequential behavior already fails or cannot be exercised, keep the affected evidence and return the failure or verification gap. Continue independent cleanup whose evidence can be checked.
2. **Trace the scenarios in scope to their purpose.** Read the actual assertions and what they exercise. Name the consequential caller-visible regression each new or materially rewritten scenario catches and why the existing evidence misses it. For a removal, identify the surviving check or enforced guarantee that catches the same regression, or show why the scenario establishes no consequential claim under the current contract. Keep distinct risks visible even when they share similar setup.
3. **Simplify the suite.** Keep the clearest existing scenario where it already supplies the evidence. Otherwise consolidate overlapping scenarios, strengthen an existing check, or retain the smallest focused regression test. Remove task-only reproducers once their evidence is captured. Simplify fixtures and helpers where they obscure the setup or assertion. If a test appears mis-specified or reveals a production defect, return that finding to the caller for diagnosis. Never make a failing check pass by dropping or weakening a required assertion.
4. **Verify the result.** Rerun affected focused checks on the resulting suite. When redundancy is uncertain for a consequential case, exercise the retained check against the original defect or a small, reversible behavioral break if practical. Keep the evidence if equivalence remains unclear. Stop when every retained addition has a distinct purpose and consequential behavior still has evidence. In standalone use, run the applicable completion checks and project gates. In Execute, return the changes and observed results so the caller can finish final verification.

## Result

Report meaningful removals or consolidations, the regression each retained addition covers, and the checks and limits. A diff with zero new permanent tests is complete when existing evidence covers the change. A justified regression test stays even if it is the only addition.
