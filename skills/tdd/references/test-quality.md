# Test Quality

Use these checks to keep Effect v4 tests behavior-first and resilient to refactors. Apply the entrypoint's TypeScript and Effect guidance when writing code.

## Strong behavior tests

A strong behavior test:

- Verifies user- or caller-visible outcomes from a public Effect API.
- Runs the Effect to completion through the project's compatible test integration; asynchronous tests await completion so failures reach the runner.
- Mocks only external boundaries via `Layer`, not internal modules.
- Uses typed errors and `catchTag` assertions for failure paths.
- Survives internal refactors that preserve behavior.

For a complete success-path example, read [Mocking boundaries](mocking-boundaries.md). For typed failure translation through a production layer, read [Effect testing](../../effect-best-practices/topics/testing.md) and follow its applicable guidance. Both retain the production capability and replace only its external edge.

## Weak implementation-coupled tests

A weak implementation-coupled test usually:

- Verifies internal collaborator calls, ordering, or private helpers.
- Spies on module internals instead of asserting returned behavior.
- Breaks during harmless internal restructuring.

Example:

```ts
it("checkout calls authorizePayment once", async () => {
  const spy = vi.spyOn(orderWorkflow, "authorizePayment");

  await runCheckoutImperative(cart);

  expect(spy).toHaveBeenCalledTimes(1);
});
```

## Quick heuristic

Ask: "If internals change but behavior stays the same, should this test still pass?"

- If `yes`, test design is likely healthy.
- If `no`, move assertions to behavior at the public interface.
- If timing is involved, use `TestClock` from `effect/testing` and explicit coordination to make the behavior deterministic.
