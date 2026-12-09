# Testing

For general test-boundary and evidence decisions, read [Test Capabilities](../../principle-test-capabilities/SKILL.md) in full and follow its applicable guidance. This topic specializes those decisions for Effect ownership, interruption, layer sharing, and generated evaluations.

Build the capability from its production Layers and supply controlled Layers at the external edges that need substitution. Keep the production wiring that supplies the capability's failure handling and scope behavior.

Treat test sharing as an explicit ownership choice. Isolate mutable state and identity-specific dependencies unless sharing is part of the contract. For asynchronous behavior, identify the application milestone that makes the next assertion meaningful; elapsed time is not evidence of that milestone. Assert resource release only after its owner has actually closed.

If a property is the right check, follow the shared [property-based guidance](../../principle-test-capabilities/references/persistence-and-generated-data.md#property-based-testing) for selection, generators, and execution budgets.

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

`Effect.flip` exchanges success and typed failure channels: an expected failure becomes a value to inspect, while unexpected success fails the test. If the contract is about a defect or interruption instead, observe the cause or exit. The fixture supplies a provider failure, but the production capability must perform the translation; passing the provider error through would fail this test. This does not prove provider protocol compatibility, model quality, or resource cleanup.

Check the consuming project's installed `@effect/vitest` documentation for harness setup. The Effect API source basis is the installed `effect/AGENTS.md`, `ai-docs/src/09_testing/20_layer-tests.ts`, and `src/Effect.ts` (`flip`); these are library-relative paths. API facts remain with those sources, not this example.
