# Check a flow before and after implementation

Suppose you open preview A, switch to B and receive A's response late. What should appear while B is loading? What if A arrives after B? A screenshot of the finished preview can miss a moment when the app shows the wrong document.

Interface First and Work Mode consider formal verification and property-based testing separately and briefly explain both choices in their response. You can expect an explanation like “I model-checked late replies because they can overwrite a newer selection. I deferred property-based testing until there’s a preview implementation to exercise.”

## During design

> Use Interface First to design the preview switcher. It should clear the old preview immediately. People can switch again while a document is loading. Show me what they see when replies arrive out of order and what still needs a decision.

[Interface First](../skills/interface-first/playbooks/statecharts.md) pairs the views with a statechart. Here is a projection of the two-request example. A late response has no visible effect in either B state.

```mermaid
stateDiagram-v2
    [*] --> Empty
    Empty --> LoadingA : Open A
    LoadingA --> ShowingA : A arrives
    LoadingA --> LoadingB : Open B
    ShowingA --> LoadingB : Open B
    LoadingB --> ShowingB : B arrives
    LoadingB --> LoadingB : A arrives [still pending] / ignore
    ShowingB --> ShowingB : A arrives [still pending] / ignore
```

The [executable model](../skills/formal-verification/assets/preview.tla.ts) also tracks which replies are outstanding. That distinction matters when two paths lead to the same screen. The [TLA-TS walkthrough](../skills/formal-verification/references/tla-ts.md) shows how to run it, break it and check a separate progress claim.

| Promise                                    | What would break it?                               | Evidence                                                                                |
| ------------------------------------------ | -------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Only the current selection can be visible. | Open A, open B, then display A's reply.            | Removing the identity guard exposed this path.                                          |
| A delivered current reply must appear.     | Open B after A, receive B, keep showing a spinner. | Dropping B's result broke a second invariant.                                           |
| Selecting B eventually displays B.         | The transport never delivers B.                    | The progress check failed. A timeout can offer recovery, but cannot guarantee delivery. |

The first two rules held in all seven reachable states of the original model with TLA-TS 0.0.24. That leaves a product question. If B never arrives, should the user see a retry action, a way to return to A, or both?

## During development

> Use Work Mode to implement the accepted switcher. Replay the problematic orders against the real preview, then exercise longer bursts with Effect. Keep any assumptions about the network visible.

[Work Mode](../skills/work-mode/playbooks/execute.md) can reuse the checked design. The [Effect property example](../skills/effect-best-practices/topics/testing.md#generate-overlapping-requests) observes the preview after each delivery. In a trial with a deliberately broken callback that accepted stale replies after a third selection, the two-request model still passed. The generated test reduced the failure to three opens and a reply from the first request.

To reproduce the trial, use a scratch directory with Effect 4.1.7, `@effect/vitest` 4.1.7 and Vitest 5.1.2. Save the linked property example as `preview.test.ts` beside this `preview.ts` fixture.

```ts
export function makePreview() {
  let selected = 0;
  let text: string | undefined;
  return {
    open() {
      const request = ++selected;
      text = undefined;
      return (payload: string) => {
        if (request === selected) text = payload;
      };
    },
    current: () => text,
  };
}
```

Run `vitest run preview.test.ts` with the project's runner. In the scratch copy, replace the guard with `request === selected || selected > 2` and rerun. The test should fail and print the shrunk requests and a replay token. Restore the guard and check that it passes.

For a focused assessment, try “Use Formal Verification to check whether our model still matches the preview after the transport refactor. Report findings only.” For a serializer or migration with many possible inputs, ask for the [property-based check](../skills/principle-test-capabilities/references/persistence-and-generated-data.md#property-based-testing) directly. A statechart adds little when event order cannot change the outcome.
