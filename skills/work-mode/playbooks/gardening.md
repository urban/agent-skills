# Garden the affected capability

Run once per slice in [Execute](execute.md#verify-and-finish), starting from passing focused checks. In [Change Review](change-review.md) and [Codebase Review](codebase-review.md), inspect and recommend only. Use the caller’s scope, accepted behavior, current code, baseline and available history. Stay with the affected capability even when the rest of the project has similar problems.

## Inspect and improve

1. **Look beyond the diff.** Trace the behavior to its owner, callers and existing tests. What has become unnecessary? What can still go wrong? On each return to this area, check whether earlier fixes held. Use repeated edits, slow checks, flakes or incidents to focus on the most useful nearby improvement. A flaky check may have exposed a real race.
2. **Simplify or strengthen the owner.** Look for competing implementations, redundant guards and needless indirection. Establish what protects every affected path, including failure and recovery, before removing a guard. For a recurring mistake, prefer preventing it through the API, types or existing static checks. Challenge the remedy with a past failure when available. After production edits, rerun affected checks before reducing tests.
3. **Revisit tests.** Follow [Simplify Tests](simplify-tests.md) when scenarios or evidence change materially, or when a guarantee is introduced, strengthened, consolidated, weakened or removed. Also follow it for likely overlap or a gap found during this pass, even in unchanged files. Supply the baseline, relevant diff, guarantees, checks and permitted scope. In review, use its comparisons to recommend what to keep, strengthen, combine or retire and why.
4. **[Follow the last caller](#follow-the-last-caller).** Include anything left behind by test cleanup.

## Follow the last caller

Trace removed or migrated uses through wrappers, exports, fixtures, helpers, dependencies, CI entries and examples. Use existing reference and unused-code tools where available. Check public consumers, dynamic registration, configuration, persisted formats and compatibility commitments before declaring a path dead. A quiet trace or empty search alone cannot establish that.

Migrate remaining in-scope callers to the supported path before retiring the old one. If only internal callers remain and no public contract requires the export, make it private. Remove confirmed leftovers within scope and check what each removal makes unused. For example, retiring a duplicate test can leave its fixture loader unused, which can in turn leave a package without a consumer.

## Return to the caller

In Execute, apply safe changes within scope and leave uncertain cases intact. Verify affected consumers and the surviving behavior. Undo only your cleanup if it breaks a guarantee. Carry material changes, evidence and remaining gaps into final verification. Revisit affected decisions if later integration changes their basis.

In review, fold supported findings into the existing review. Distinguish optional improvements from defects. Stop after the scoped pass. A sound result can leave everything in place.
