# Run a periodic retrospective

Use for one occurrence of a recurring inquiry, including a manual run or a retry. A separately configured host supplies the trigger and explicitly selects Retrospective. Follow the complete [Retrospective entrypoint](../SKILL.md) and its comprehensive workflow once. This playbook determines the scope and continuity of that run. It installs no scheduler.

## Establish the assignment

Confirm the question, authorized projects and sources, audience, time zone or revision bounds, first-run range, limits and destination for the result. Use the host's actual access. A recurring instruction grants no new permission to inspect projects, edit guidance, create tickets or publish findings.

- For one project, use the [project retrospective](project.md). For a comparison across selected projects, use the [process retrospective](process.md) and its disclosure rules. Keep the authorized set fixed unless the caller changes it.
- For a particular safeguard, include the [evaluation](evaluate.md) when the question warrants it. A time trigger alone cannot establish sufficient opportunities to judge a change.
- If an unattended run lacks a material input, continue the unambiguous, permitted portion. Identify the blocked scope and what would resolve it in the normal return. With no safe scope or audience, return only the limitation.

## Recover coverage and run

1. **Pin the end.** Use the intended cutoff for this occurrence, including its time zone, or a named revision. Make the interval edges explicit. For example, include the start of a calendar month and exclude the start of the next. For a retry, preserve the original cutoff. Keep subsequent changes for the next run.
2. **Recover the start.** Follow [Recover development history](../references/historical-evidence.md) for each project and source. Use an accessible prior result for the same question and scope. On a first run, use the agreed range. If previous results are unavailable, use a bounded fallback within scope and disclose that continuity is unknown.
3. **Check gaps and overlap.** Resume from the end of continuous coverage for that source, even if a scheduled run was missed. Revisit open gaps within the allowed range. Keep any later verified intervals distinct. On changed permissions, limits or divergent history, identify what could not be covered. Never assume a scheduled date means the work ran.
4. **Conduct the selected inquiry.** Reconcile repeated observations against their originating events before counting. Distinguish newly observed incidents, changed dispositions and unchanged findings. A retry can fill a gap without adding another occurrence. Keep the number of records recovered distinct from the number of incidents. Keep any uncertain totals qualified.
5. **Return one result.** Include the question, actual coverage, missing intervals, next useful starting points and material changes in the normal response or authorized existing destination. Respect the audience when reporting even the boundaries. Distinguish no relevant activity from an inaccessible source. If the result cannot be delivered or retained, report that limitation and leave continuation unconfirmed.

Stop after this occurrence. A future run may reuse its accessible result. Do not create a separate checkpoint, log, follow-up job or remediation task.

## Example

Git and sessions were covered through Monday. The next run reaches Friday for Git, but sessions are unavailable on Wednesday. Report the Wednesday gap even if Thursday and Friday sessions are visible. A retry with Wednesday restored can complete the interval. A Wednesday correction that refers to Tuesday's incident updates the original finding. If a later scheduled run is missed, the next authorized run resumes from Friday, subject to its limits.
