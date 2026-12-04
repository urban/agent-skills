# Refactoring Signals

Use this reference to select cleanup after the focused behavior is green. Preserve the public contract and follow the consuming project's language and framework conventions.

## Useful signals

- Repeated domain calculations, validation rules, or failure translation that can drift apart.
- An operation mixing domain policy, orchestration, and external I/O so their responsibilities are unclear.
- Names or interfaces that obscure the behavior just established by the test.
- Repeated dependency construction or resource cleanup whose ownership is ambiguous.
- Fixture mechanics hiding the scenario's causal inputs and expected result.

Choose cleanup justified by the changed behavior or nearby maintainability risk. A green check permits a bounded refactor; it does not justify an unrelated redesign or a new architecture.

## Keep green meaningful

1. Confirm the selected behavior is green before changing structure.
2. Make one coherent structural change while keeping the behavioral expectation intact.
3. Rerun the relevant checks after meaningful changes; use their actual result to decide whether to continue.
4. If a refactor breaks behavior, repair or undo that refactor before proceeding. Treat a discovered new behavior requirement as a separate selected cycle.

Useful moves include extracting a repeated domain operation, giving orchestration a clearer name, centralizing a real boundary's construction, or using the project's established resource-management mechanism. Keep helpers narrow enough that the important test inputs and outcomes remain visible.
