# Simplify Tests

## Entry conditions

Use for an explicitly requested cleanup of a suite or diff, or as part of [gardening](gardening.md). Read the project instructions, accepted behavior, baseline, current diff, affected guarantees, nearby tests and check results. Stay within the selected scope, including existing tests of the affected behavior even when their files are unchanged. In review, assess the comparisons and remaining protection only. Return findings without editing.

Read the complete [Test Capabilities](../../principle-test-capabilities/SKILL.md) entrypoint and follow its guidance on retention, public boundaries, and evidence. Reuse a full read still in context. Read only the supporting resources needed for the decision.

## Procedure

1. **Start from working evidence.** Reuse the caller's passing focused results or establish a focused baseline for standalone cleanup. If a consequential behavior already fails or cannot be exercised, keep the affected evidence and return the failure or verification gap. Continue independent cleanup whose evidence can be checked.
2. **Compare the protections.** Read the assertions, including individual table rows. Apply [the value questions](../../principle-test-capabilities/SKILL.md#the-value-of-a-test) to each candidate. For overlapping tests, what plausible bug would one catch that the other misses? Ask in both directions. Similar setup or line coverage can hide different boundaries, event orders or failure paths. Check relevant fixes or incidents when the purpose is unclear. A rare failure can still be consequential.
3. **Choose the smallest useful change.**
   - **Unique.** Keep distinct protection. If a guarantee weakened, strengthen an existing check or add a focused case for the gap.
   - **Repeated across layers.** Keep each layer that catches a distinct failure, such as incorrect wiring.
   - **Duplicate or subsumed.** Keep the clearest reliable equivalent or the stronger check that covers every consequential claim.
   - **Structurally guaranteed or obsolete.** Confirm what now prevents the failure or which promise was retired before removing the case.
   - **Vacuous or tied to internals.** If a test misses the intended break or fails on harmless refactors, rewrite it at the public boundary or remove it if its purpose is already covered.
4. **Challenge proposed removals.** Identify what will still catch or prevent each relevant regression after all cuts. Two duplicates cannot justify deleting each other. When uncertain, challenge the surviving checks with the original defect or a small reversible fault in isolation if practical. If only the candidate catches it, keep the case or strengthen the survivor and demonstrate that it catches the same break. Keep the case if doubt remains. Return suspected defects or incorrect expectations for diagnosis. Never drop or weaken a required assertion to get a pass.
5. **Verify the result.** Remove temporary reproducers after capturing evidence. Rerun affected checks on the final suite. Return changes and observed results to the gardening pass. In standalone use, [follow the last caller](gardening.md#follow-the-last-caller) within the requested scope and run applicable completion checks and project gates.

## Result

Report meaningful removals or consolidations and what makes them safe, the distinct regression each retained addition covers, checks run and remaining gaps. No additions or removals are required when existing checks suffice.
