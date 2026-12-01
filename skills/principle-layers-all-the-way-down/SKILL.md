---
name: principle-layers-all-the-way-down
description: Build useful specializations from supported primitives with explicit composition semantics. Use when designing reusable capabilities, APIs, application layers, UI components, or styling systems, especially when a default almost fits.
disable-model-invocation: true
---

# Layers All the Way Down

## Rules

- Provide opinionated defaults for common needs; treat 80% as a heuristic, not a quota.
- Build specializations as policy, restrictions, or defaults over the same supported primitives consumers can recompose. Avoid privileged wiring.
- Define meaningful combination and transformation operations. Keep results composable and useful conversions explicit where the domain supports them.
- State consequential laws and their conditions: which groupings, neutral values, or transformations preserve which observable behavior.

## Constraints

- Preserve invariants when recomposing. Expose failure, state, cancellation, and lifetime obligations wherever correct composition depends on them.
- Expose deliberate semantic building blocks; keep private coordination encapsulated. Each primitive can itself be a deep module.
- Generalize for demonstrated variation. Ordinary functions, terminal results, and local specializations remain valid; no actor model, service, or layer count is required.

## Knowledge Boundaries

Applies across APIs, application capabilities, UI, and styling. Behavior stays with its capability owner; runtime assembly selects implementations and lifetimes.

## Patterns

Use the default when it fits. Otherwise, recompose supported pieces and add custom behavior for the remaining need.

Test: can consumers replace the default arrangement through supported pieces, use the result in a larger composition where meaningful, and explain which guarantees remain true?

For evidence of recomposition or a promised law, read [Test Capabilities](../principle-test-capabilities/SKILL.md) in full and follow its applicable guidance.

## Gotchas

- Special-case flags obscure the default; offer recomposition for divergent requirements.
- Mere forwarding adds navigation; keep layers that contribute behavior, policy, or useful control.
- Matching types do not establish behavioral compatibility. Associativity permits regrouping, not reordering, and does not establish idempotence or concurrency safety.
- Custom compositions can bypass safety; keep invariant enforcement with its owning capability.
