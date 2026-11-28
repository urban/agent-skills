# Mocking Boundaries in Effect

Supply controlled implementations only at true external boundaries through Effect `Layer` composition. Apply the entrypoint's TypeScript and Effect guidance before adapting this example.

## Good places to mock

- External APIs and third-party SaaS systems.
- Database, network, and filesystem boundaries.
- Time and randomness (use `TestClock` from `effect/testing` and deterministic services when those semantics matter).

## Avoid mocking

- Internal domain behavior that can be tested through public Effect APIs.
- Private/internal helper functions and call choreography.
- Services owned by your module when real in-memory implementations are cheap.

## Design for easy boundary mocks

1. Model boundaries as focused `Context.Service` contracts.
2. Provide test implementations with `Layer.succeed` or `Layer.effect`.
3. Assert on public outcomes (`Success` / tagged `Error`), not collaborator call counts.

This self-contained Effect 4 example uses `@effect/vitest` so the test runs inside the Effect runtime and uses its assertion helpers. Keep the consuming project's compatible test setup; the behavior and dependency boundary are the contract.

```ts
import { assert, it } from "@effect/vitest";
import { Context, Effect, Layer } from "effect";

type Order = { readonly id: string; readonly totalCents: number };

class Payments extends Context.Service<
  Payments,
  {
    readonly charge: (amountCents: number) => Effect.Effect<{ readonly id: string }>;
  }
>()("dotai/tdd/Payments") {}

const placeOrder = Effect.fn("placeOrder")(function* (order: Order) {
  const payments = yield* Payments;
  const charge = yield* payments.charge(order.totalCents);
  return { orderId: order.id, chargeId: charge.id };
});

it.effect("returns confirmation for valid order", () =>
  Effect.gen(function* () {
    const result = yield* placeOrder({ id: "order-1", totalCents: 2500 }).pipe(
      Effect.provide(
        Layer.succeed(Payments, {
          charge: () => Effect.succeed({ id: "charge-123" }),
        }),
      ),
    );

    assert.deepStrictEqual(result, { orderId: "order-1", chargeId: "charge-123" });
  }),
);
```

This keeps tests stable across refactors because they assert behavior, not internals.
