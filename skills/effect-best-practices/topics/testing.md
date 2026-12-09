# Testing

For general test-boundary and evidence decisions, read [Test Capabilities](../../principle-test-capabilities/SKILL.md) in full and follow its applicable guidance. This topic specializes those decisions for Effect ownership, interruption, layer sharing, and generated evaluations.

Use production service layers composed with controlled external test layers for fast capability feedback. Keep application orchestration real; choose transport or real-resource tests only for guarantees those owners establish. Apply the shared principle's substitute-fidelity and retention rules rather than re-testing Effect's mechanisms. A reusable contract check can compare test and production implementations when their interchangeability matters.

Treat test sharing as an explicit ownership choice. Isolate mutable state and identity-specific dependencies unless sharing is part of the contract. For asynchronous behavior, identify the application milestone that makes the next assertion meaningful; elapsed time is not evidence of that milestone. Assert resource release only after its owner has actually closed.

Choose observations by contract. Exact calls matter for wire payloads, command arguments, idempotency keys, or release obligations. Incidental call order, private queues, and cache layout usually obscure the behavior. Preserve a concrete regression example when it expresses the bug more clearly than a broad property.

For property selection, generators, and execution budgets, follow the shared [property-based guidance](../../principle-test-capabilities/references/persistence-and-generated-data.md#property-based-testing).

**Tradeoff:** handler-level evidence may be sufficient for domain and protocol interpretation, while transport, restart, persistence, or shutdown claims need their actual owners exercised. Use Effect's testing documentation for APIs and harness setup; this topic determines what those tests must establish.

## Effect property checks

Check the installed v4 `Arbitrary` documentation/source before adapting the [API reference](https://effect.website/docs/v4/api/effect/Arbitrary). Derive domain inputs with `Arbitrary.schema` and use `Arbitrary.checkEffect` for pure or effectful application laws. Assert its `Passed` result through the test runner: `Falsified`, `Exhausted`, and `ReplayMismatch` must not silently pass merely because the Effect completed. Preserve failure diagnostics and replay information.

Acquire and release a fresh stateful service composition inside each property evaluation, including shrinking. The runner inherits provided services and does not rebuild layers or reset mutable state between cases. Control time and external responses, treat generated values as immutable, and enable concurrent cases only when their state and outcomes are independent.

## Supply the external edge, exercise the production capability

This example uses Effect 4.1.0. Check the consuming project's installed source before adapting APIs. The contract is that provider unavailability becomes a caller-actionable `SummaryUnavailable` identifying the document. `Summary.layer` is the production implementation; only `TextProvider` is replaced. In an application test, import the production contract and layer rather than copying them into the test.

```ts
import { assert, it } from "@effect/vitest"
import { Context, Effect, Layer, Schema } from "effect"

class ProviderUnavailable extends Schema.TaggedError<ProviderUnavailable>()("ProviderUnavailable", {}) {}
class SummaryUnavailable extends Schema.TaggedError<SummaryUnavailable>()("SummaryUnavailable", {
  documentId: Schema.String
}) {}

class TextProvider extends Context.Service<TextProvider, {
  generate(source: string): Effect.Effect<string, ProviderUnavailable>
}>()("example/TextProvider") {}

class Summary extends Context.Service<Summary, {
  create(documentId: string, source: string): Effect.Effect<string, SummaryUnavailable>
}>()("example/Summary") {
  static readonly layer = Layer.effect(Summary, Effect.gen(function*() {
    const provider = yield* TextProvider
    const create = Effect.fn("Summary.create")(function*(documentId: string, source: string) {
      return yield* provider.generate(source).pipe(
        Effect.mapError(() => new SummaryUnavailable({ documentId }))
      )
    })
    return Summary.of({ create })
  }))
}

it.effect("provider unavailability identifies the document in the public failure", () =>
  Effect.gen(function*() {
    const provider = Layer.succeed(TextProvider, {
      generate: () => Effect.fail(new ProviderUnavailable({}))
    })
    const application = Summary.layer.pipe(Layer.provide(provider))

    const summary = yield* Summary
    const error = yield* Effect.flip(summary.create("doc-7", "Meeting transcript"))
    assert.ok(error instanceof SummaryUnavailable)
    assert.equal(error.documentId, "doc-7")
  }).pipe(Effect.provide(application))
)
```

`Effect.flip` exchanges success and typed failure channels: an expected failure becomes a value to inspect, while unexpected success fails the test. Defects and interruption require their own cause/exit observations. The fixture supplies a provider failure, but the production capability must perform the translation; passing the provider error through would fail this test. This does not prove provider protocol compatibility, model quality, or resource cleanup.

Check the consuming project's installed `@effect/vitest` documentation for harness setup. The Effect API source basis is the installed `effect/AGENTS.md`, `ai-docs/src/09_testing/20_layer-tests.ts`, and `src/Effect.ts` (`flip`); these are library-relative paths. API facts remain with those sources, not this example.
