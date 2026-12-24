# Testing

For general test-boundary and evidence decisions, read [Test Capabilities](../../principle-test-capabilities/SKILL.md) in full and follow its applicable guidance. This topic specializes those decisions for Effect ownership, interruption, layer sharing, and generated evaluations.

Build the capability from its production Layers and supply controlled Layers at the external edges that need substitution. Keep the production wiring that supplies the capability's failure handling and scope behavior.

Treat test sharing as an explicit ownership choice. Isolate mutable state and identity-specific dependencies unless sharing is part of the contract. For asynchronous behavior, identify the application milestone that makes the next assertion meaningful; elapsed time is not evidence of that milestone. Assert resource release only after its owner has actually closed.

If a property is the right check, follow the shared [property-based guidance](../../principle-test-capabilities/references/persistence-and-generated-data.md#property-based-testing) for selection, generators, and execution budgets.

## Effect property checks

Check the installed v4 `Arbitrary` documentation/source before adapting the [Schema to Arbitrary guide](https://effect.website/docs/v4/schema/arbitrary) or [API reference](https://effect.website/docs/v4/api/effect/Arbitrary). `Arbitrary.schema` generates the decoded `Type`. For raw wire inputs or deliberate rejection cases, choose a generator for that input domain. Sample uncertain generators to check that relevant cases can occur.

Use `Arbitrary.checkEffect` for pure or effectful application laws. Assert its `Passed` result through the test runner. `Falsified`, `Exhausted` and `ReplayMismatch` must fail the check even though the Effect completed. Preserve the shrunk input and replay token for falsifications. Rerun the same generator and property with `{ replay: result.replay }` before changing them. A token can stop working after a generator or version change.

Acquire and release a fresh stateful service composition inside each property evaluation, including shrinking. The runner inherits provided services and does not rebuild layers or reset mutable state between cases. Control time and external responses, treat generated values as immutable, and enable concurrent cases only when their state and outcomes are independent.

### Generate overlapping requests

This example extends the [two-request model](../../formal-verification/references/tla-ts.md#two-overlapping-previews) to longer bursts. It assumes a public `makePreview()` whose `open()` clears the view and returns that request's delivery callback. `current()` reads the displayed text. Import the actual capability and adapt the seam to its public contract. The example uses Effect 4.1.7.

```ts
import { assert, it } from "@effect/vitest"
import { Arbitrary, Effect, Schema } from "effect"
import { makePreview } from "./preview.ts"

it("clears the visible preview as soon as another document opens", () => {
  const view = makePreview()
  const deliverA = view.open()
  deliverA("A")
  assert.strictEqual(view.current(), "A")

  view.open()
  assert.isUndefined(view.current())
})

const burst = Arbitrary.schema(
  Schema.Array(Schema.Struct({ order: Schema.Int, text: Schema.String })).check(
    Schema.isMinLength(2), Schema.isMaxLength(6)
  )
)

it.effect("only the latest preview can supply the displayed text", () =>
  Effect.gen(function*() {
    const result = yield* Arbitrary.checkEffect(burst, (requests) => {
      const view = makePreview()
      const replies = requests.map(({ order, text }, index) => ({
        order, index, payload: String(index) + "/" + text, deliver: view.open()
      }))
      let expected: string | undefined
      for (const reply of replies.toSorted((a, b) => a.order - b.order)) {
        reply.deliver(reply.payload)
        if (reply.index === requests.length - 1) expected = reply.payload
        if (view.current() !== expected) return false
      }
      return true
    }, { runs: 100, seed: 42 })
    assert.strictEqual(result._tag, "Passed", Arbitrary.formatCheckFailure(result))
  })
)
```

The first test makes A visible before opening B. The property opens every document before any replies arrive, so it cannot catch a failure to clear an existing preview.

The index keeps payloads distinguishable during shrinking. Generating an order for each request preserves a valid callback per delivery. The property samples one successful reply per request. It cannot establish behavior for every schedule or the underlying transport. For an effectful owner, return a scoped Effect from the property that exercises its production layers.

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
