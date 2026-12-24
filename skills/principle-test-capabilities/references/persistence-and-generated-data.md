# Persistence and generated data

## Persistence fidelity

Choose a persistence substitute from the semantics under test:

| Behavior | Suitable evidence |
| --- | --- |
| Application branching independent of storage details | Focused fake adapter |
| Mapping rows and database errors | Adapter test against local database |
| Constraints, joins, ordering, migrations, transactions | Real local database engine |
| Dialect, locking, isolation, or extension behavior | Same engine/version family as production when practical |

SQLite is useful when the application uses SQLite or when ordinary relational semantics are sufficient. It is not a universal stand-in for PostgreSQL, MySQL, or another engine when dialect, isolation, locking, extensions, or type behavior matter.

Keep each test isolated through transactions, schemas, databases, containers, or deterministic cleanup according to engine behavior. Assert through the public persistence/application surface unless direct database inspection is the behavior being verified.

## Test-data construction

Tests should create domain values through production parsers, smart constructors, builders that call those constructors, or schema-derived arbitraries. A cast-based fixture can construct an illegal state and make both success and failure assertions meaningless.

## Property-based testing

Use the cheapest clear technique: a focused example may be sufficient. Prefer a compact property to a large example matrix when broader inputs can expose a consequential law at reasonable generation and execution cost. Examples and properties need not both cover the same law; retain a concrete example when it adds clarity or catches a distinct mistake. Useful laws include:

- parser/encoder round trip
- normalization idempotence
- state-machine invariant preservation
- ordering or monotonicity
- serialization compatibility
- shared observable semantics of replaceable service implementations

Ground each law in a public contract, domain invariant, documented behavior, real usage, or known regression. Reject tautological or vacuous properties, confirm generated values belong to the intended domain, and verify that a counterexample represents a real contract violation rather than an invalid assumption.

Generating from a schema and checking the same schema usually tests the generator/library rather than application behavior. A round trip alone can hide matching encoder/decoder mistakes; distinguish canonicalization from lossless identity and add an independent example when needed.

Generate valid values directly. Generate invalid categories deliberately when testing rejection. Avoid filtering arbitrary values until only a tiny fraction survive, because shrinking and coverage both degrade.

For stateful laws, start from a reachable state and generate commands or event schedules. Preserve relationships such as which request a response belongs to, including during shrinking. Exercise both accepted operations and relevant stale, duplicate or rejected events. Check observable consequences after each meaningful step so a later success cannot hide a transient violation. An independent model can predict observations. Reusing the same reducer to compute both sides cannot expose its mistakes.

For a counterexample from a model checker, replay that exact ordering deterministically. Use generation for the remaining uncertainty, such as different identities, payloads or longer histories. Confirm the triggering situation actually occurs. A passing sample of mostly ignored commands says little about recovery. Keep a minimized regression when it protects a distinct failure that random sampling could miss.

For Effect v4 generation and replay, read [Effect Best Practices](../../effect-best-practices/SKILL.md) in full, follow it and use the [testing topic](../../effect-best-practices/topics/testing.md#effect-property-checks) and only the other resources needed for the law.

Bound runs, discards, collection/sequence complexity, shrinking, and expensive resources to the confidence question; do not introduce a model-based harness or expand run counts merely to appear thorough. Recreate mutable fixtures and any independent model for every evaluation, including shrinking. Keep failures replayable through the runner's seed/token and reported counterexample, since replay formats may change. Generated checks provide evidence over sampled cases, not proof over every value or schedule.

Colocate a domain-specific arbitrary near the domain module when that placement matches repository organization and multiple tests reuse it. Do not export test-only generators from the production public package surface solely for convenience; use a test-support entrypoint or local test module when appropriate.
