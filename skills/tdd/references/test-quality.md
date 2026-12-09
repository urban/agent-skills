# Test Quality

Use this reference when deciding whether the selected regression check exposes the intended behavior gap. Follow the entrypoint's required Test Capabilities guidance for evidence and composition decisions.

## Make the reproduction diagnostic

- Name the promised behavior and assert the result through the public boundary that owns it: a function, service, API, CLI, or UI as appropriate.
- State expected values and failures independently of the implementation. For example, a documented invoice rounding rule supplies the expected total; calling the production rounding helper to calculate that expectation does not.
- Run the check before the repair and inspect its actual failure. A missing dependency, compilation error, rejected fixture, or unawaited operation can hide the reported defect.
- Wait for the public operation and its observable completion using the project's test conventions. Ensure asynchronous failures reach the runner.
- Keep the expectation stable across the repair. A test that becomes green by dropping the failing assertion has not established the fix.

For dependency setup, read [Mocking boundaries](mocking-boundaries.md). Use the project's deterministic clock, randomness, and synchronization controls when those semantics affect the claim.

## Refactor sensitivity

Ask whether changing internal structure while preserving the promised behavior would leave the test passing. Assertions on private helpers, incidental call counts, or internal ordering usually freeze the repair's implementation. Exact interactions are valid when the public protocol or lifecycle itself promises them.

If a test passes before the repair, investigate whether the defect needs different inputs or belongs to another public boundary. Do not report a red-green cycle from a check that never exposed the defect.
