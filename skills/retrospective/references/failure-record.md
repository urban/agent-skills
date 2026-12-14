# Failure record across runs

Keep just enough local Markdown to recognize the same failure in a later session, even after the immediate fix. Retrospective uses these observations to decide what should change. Recording an event does not start a retrospective.

## Capture one occurrence

1. Record consequential, preventable failures in how work was done, including a missed defect, a repeated manual correction or an avoidable verification gap. Skip routine retries, expected failing tests during TDD and speculative concerns. Capture the first real incident so a later run can recognize it.
2. Use the project's existing durable local process record. If none exists and local notes are permitted, use `.work-mode/failures.md` at the persistent project root. Read the relevant entries before updating. Keep the record out of commits and published artifacts unless explicitly requested. Never write into the installed skill pack or a disposable checkout. The executing agent owns the record when working alone. With delegation, workers and read-only reviewers return evidence to the coordinator, who records it once. Save before handoff or a blocked stop. If persistence is unavailable or prohibited, return a compact unsaved entry and state the gap.
3. Reuse a stable issue key for the same broken expectation and failure mechanism. Compare the evidence before grouping. Similar error text alone is insufficient. Under that key, append the date, originating run ID (use a stable task and revision reference if no session ID exists), relevant revision or task, expected and actual behavior, consequence, minimal reproduction or evidence location, and immediate response. Distinguish observation from suspected cause. Omit secrets, personal data and raw transcripts.
4. Count distinct originating runs that independently encountered the failure. A retry, multiple reviewers, or a later report of the same incident enriches the existing observation. Preserve facts when the origin is unclear without inflating the count. Read back the result. On a second distinct occurrence, flag the issue for prevention in the next retrospective. A serious first occurrence can warrant immediate attention. Surface the key and record location to the caller.

## Revisit during a retrospective

Trace the observations to the responsible behavior or workflow. Check for an existing safeguard and why it missed the case. Identify the owner and lowest-cost reliable intervention. Link the proposed remedy, the evidence that would disprove it and any implemented protection to the same issue when updates are authorized. Preserve prior occurrences.

Test an objective safeguard with the observed failure and a valid counterexample. For a judgment change, compare decisions on representative assignments. Later runs should check whether the safeguard caught the case, missed it or blocked valid work. Reopen the issue on recurrence after a fix. Absence of reports alone cannot prove prevention.

## Example

```markdown
### stale-client-generation — prevention candidate

- 2026-12-04 · run A · revision 12ac. Schema changed but generated clients stayed stale. Consumer build failed. Regeneration restored the build.
- 2026-12-09 · run B · revision 64be. A second schema edit left stale output. The same build failed. Two review comments refer to this one occurrence.
- Proposed for the build owner. Run the existing generator in a clean checkout and compare tracked output. Replay the stale revision and an up-to-date revision before adopting the check.
```

The issue is a local observation. Ticket creation, publication, policy changes and implementation each follow the actual authorization for that work.
