# Formal verification for stateful flows

Formal verification uses mathematical methods to check whether a design or implementation satisfies a precise requirement. It’s especially useful when correctness depends on the order of events, as with overlapping requests, retries or cancellations.

Start with the state machine that owns the behavior. Its guards can prevent invalid transitions by construction. When you need to know whether *any* allowed sequence can break a rule, [Formal Verification](../skills/formal-verification/SKILL.md) can check an executable statechart directly if the available tools support it. A separate model helps when the chart leaves out something consequential, such as replies still in flight.

If a rule fails, the checker shows the sequence of events that broke it. Work Mode can replay that sequence against the implementation and use property-based tests to explore cases beyond the model’s bounds.

## During design

> Use Interface First to design the preview switcher. It should clear the old preview immediately. People can switch again while a document is loading. Show me what they see when replies arrive out of order and what still needs a decision.

[Interface First](../skills/interface-first/playbooks/statecharts.md) maps the preview states and transitions in a statechart. Once the user selects document B, a late response for A must leave the preview unchanged, whether B is still loading or already visible.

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

[Work Mode](../skills/work-mode/playbooks/execute.md) can turn the checked design into [preview tests](../skills/effect-best-practices/topics/testing.md#generate-overlapping-requests). A focused example verifies that A disappears as soon as B opens. An Effect property test varies the order of replies in longer bursts and checks the preview after each delivery.

To try both tests, use a scratch directory with Effect 4.1.7, `@effect/vitest` 4.1.7 and Vitest 5.1.2. Save the linked example as `preview.test.ts` beside this `preview.ts` fixture.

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

Run `vitest run preview.test.ts` with the project's runner. Both tests should pass. Try each change separately in the scratch copy, rerun the tests and restore the fixture after each trial.

1. Remove `text = undefined;` from `open()`. Only the focused example should fail. The property opens every document before the first reply, so it never starts a request with A visible.
2. Replace the guard with `request === selected || selected > 2`. Only the property should fail. With the supplied seed, Effect reduces the failure to three opens and a reply from the first request. This exceeds the model’s two-request bound. The failure includes a replay token.

For a focused assessment, try “Use Formal Verification to check whether our model still matches the preview after the transport refactor. Report findings only.” For a serializer or migration with many possible inputs, ask for the [property-based check](../skills/principle-test-capabilities/references/persistence-and-generated-data.md#property-based-testing) directly. A statechart adds little when event order cannot change the outcome.
