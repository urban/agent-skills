# Refactoring Signals

Refactor only after tests are green, and keep behavior stable.
These signals assume an Effect v4 codebase that uses public APIs, `Layer` wiring, and tagged errors. Follow the entrypoint's TypeScript and Effect guidance for the current installed version.

## Common signals

- Repeated `Layer` setup or provisioning logic across tests.
- Multiple `Effect.gen` blocks duplicating the same sequence.
- Repeated ad-hoc error branches that should become tagged errors with `catchTag`.
- Large `Effect.fn` bodies mixing orchestration, validation, and boundary calls.
- Naming or service contracts that hide domain intent.

## Safe sequence

1. Ensure all relevant tests are green.
2. Make one structural change.
3. Re-run tests.
4. Continue only while still green.

## Typical refactor moves

- Extract repeated effectful logic into a named `Effect.fn("...")`.
- Keep boundary implementations in the owning `Layer`; use `Context.Service` when the dependency needs contextual identity.
- Replace untyped schema-backed failures with self-typed `Schema.TaggedError` classes.
- Collapse branching into focused domain operations with `Effect.catchTag`.
- Use `Effect.acquireRelease` for resource lifecycles instead of manual cleanup.

If tests fail during refactor, either revert that change or re-enter `RED` intentionally with a new behavior test.
