# Preserve intent in Git

Apply when creating commits is already authorized. Respect the project's conventions, the requested history shape and the boundary between committing, pushing and releasing.

## Choose the boundary

Prefer one coherent decision or outcome per commit. Keep the code, consumer changes, regression evidence and required documentation together when separating them would leave a broken or misleading intermediate state. Split independent changes when a reader could evaluate or revert one without the other. Avoid exposing exploratory edits as separate milestones.

Inspect the staged diff and intended history before committing. Preserve unrelated work, including other hunks in the same file. Check each intermediate result to the extent its claims require. Never attribute a check of the final combined tree to an earlier commit unless its relevant inputs match.

## Write for a future reader

Name the outcome in the title. A title alone can cover an obvious correction. For a consequential change, ask what the diff cannot tell a reader. Include only the context that would change a later decision.

- Explain the problem, constraint or observed failure that motivated this choice. Preserve a real tradeoff, rejected alternative or condition for reconsideration when it matters.
- Link an existing decision record when it owns the rationale. Follow [project conventions](context-and-handoff.md#preserve-rationale-where-it-belongs) for lasting architectural decisions. Avoid copying the record or inventing history.
- For process improvements, explain the observed problem, the evidence behind it and why the change should help. Identify a comparable future decision, the result that would challenge the remedy and a legitimate case it must preserve. Link the original incident when safe. Keep rollout or adoption claims separate from the commit date.

Use ordinary prose. Omit private conversation details, secrets and speculative claims. Keep the reason discoverable in the final history when a squash or other consolidation is authorized.

## Example

```text
Exercise the public entrypoint in the adapter test

The direct import kept passing when the package stopped exporting
the adapter. Importing it the way a consumer does catches that
omission without duplicating every adapter test.

Removing the export should fail this test. Moving the implementation
behind the same public entrypoint should leave it green.
```
