# Recover development history

Use for a retrospective that needs evidence beyond the supplied work. Start with the question, authorized project or projects, permitted audience and any requested dates, revisions or prior findings. Work read-only within those limits. Keep source material in its original location.

## Choose a window

1. Honor an explicit range. Otherwise find the most recent relevant assessment that states which project, question, sources and interval it actually covered. Continue from its last covered point. An earlier recommendation or a saved date alone cannot establish coverage.
2. With no reliable boundary, use a relevant release, change, task or bounded recent sample. Pin the end of the inquiry. Give each project and source its own limits. A complete Git range says nothing about missing sessions or reviews.
3. If coverage is partial, history diverged or an event could straddle the boundary, overlap a small, stated interval. Reconcile that overlap with prior findings. Keep uncovered intervals visible. Stop expanding once the question is answered or the agreed limit is reached.

## Find evidence available here

Inspect the host's supported tools and supplied records for the named project. Start with the cheapest source likely to answer the question. Follow leads in either direction, including from reverts or human corrections to mistakes that nobody flagged at the time.

| Source | What to inspect | Limits |
| --- | --- | --- |
| Conversations and sessions | Use project or thread filters where supported, then inspect relevant turns, user corrections, worker returns and actual check results. Supplied exports can fill gaps. | A summary, title or inherited quotation can point to an event. Verify the originating exchange when possible. |
| Git and project records | Read commit bodies and affected diffs, decision records, releases, reversions and later repairs. Check the relevant branch and which revision landed. | A checkout may be shallow. Squashes, cherry-picks and rebases can change identities. |
| Reviews, issues and CI | Follow task and revision links to findings, dispositions, failed jobs and reruns. Check the tested revision. | Multiple comments or retries can describe a single failure. Passing CI covers only what ran. |
| Shared guidance | Compare the relevant instructions with what the session identifies as installed, selected and applied. Look for material deviations and opportunities to catch the problem. | The date a skill changed in Git does not establish availability to an agent. |

For example, within a known Git range, use `git log --format=fuller BASE..TIP -- path` for messages and `git show REV -- path` for a candidate change. Verify that the base belongs to the intended history. The range excludes the base. Inspect the base separately if it is the intervention under study. A path filter can miss a related change elsewhere.

Read enough pages or linked records to cover the claimed interval. When tools or access are missing, continue with permitted sources and say which conclusion remains uncertain. Do not search private host storage, enumerate unrelated projects, request credentials or create a parallel store.

## Correlate and count

- Anchor an event in the originating task or run and affected behavior. Match explicit revision, review, job or task references first. Check the surrounding decision and change. Treat timing, similar text and matching paths as leads until corroborated.
- Count one occurrence for a failure, its reports, retries, repair and later retellings. A separate opportunity where the same mistake was made again can establish recurrence. A carried-over defect observed by another session is still the original occurrence. Leave ambiguous matches unresolved and avoid precise totals that depend on them.
- For example, an earlier review covered a build failure through revision B. A later review starts at B, sees another comment about that failure and a fix at C. Update the disposition once. A new change at D that independently repeats the mistake supplies a second occurrence.

Return only the supporting references safe for this audience, coverage by source, distinct events, contrary evidence and gaps needed by the caller. Include the last point actually examined so a later inquiry can resume from this result. Use the normal response or an existing authorized record. Create no checkpoint file, transcript copy or failure journal.
