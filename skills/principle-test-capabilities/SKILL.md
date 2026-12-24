---
name: principle-test-capabilities
description: Test capabilities through their public contracts and real production composition. Use when writing, reviewing, keeping, or reducing tests, choosing test boundaries, or substituting dependencies.
disable-model-invocation: true
---

# Test Capabilities

## Rules

- Test what a capability promises through the closest public boundary that owns the behavior. Keep its relevant production composition real and control genuine external dependencies.
- Assert caller-observable outcomes: values, failures, readable state, messages, protocol requests, or resource lifecycle. Derive expectations independently from the implementation.
- Choose substitutes by the semantics the claim depends on, including persistence, ordering, concurrency, retries, and cleanup. Keep inexpensive, deterministic internal collaborators real.
- Keep the routine suite small and fast. Keep a test in the suite only if it can catch a realistic, consequential regression not already covered by enforced types, static checks, dependency guarantees, or existing tests. Weigh that benefit against setup, execution, diagnosis, and maintenance cost rather than counts or coverage targets.
- Prefer a focused example when it answers the question. Weigh [formal verification and property-based testing](#verification-choices) independently when choosing evidence.
- Match each claim to what was actually exercised. A defect reproduction must fail because of the intended behavior gap; setup failures establish only a broken check. State unverified behavior and evidence limits explicitly.
- Keep scenario-defining inputs, actions, and expectations visible together. Construct valid domain values through production constructors or parsers; generate invalid categories deliberately.

## Constraints

- Do not replace internal domain behavior or layer wiring with mocks merely because dependencies are injectable. Do not use module replacement as the default seam.
- Do not export internals or introduce services, layers, or abstractions solely to spy on implementation details.
- Do not freeze internal call order or counts. Exact interactions are valid evidence when the interaction itself is the public contract.
- Preserve evidence for consequential contracts when reducing a suite; retire obsolete or low-value cases under the same retention bar. Do not repeat the same behavioral proof at every layer.
- Do not re-test compiler guarantees or dependency mechanisms. Test the application's own policy, configuration, adaptation, and composition, including consequential validation of uncontrolled inputs.
- Keep routine suites deterministic; control clocks, randomness, and synchronization, and invoke live external evaluations separately.
- Do not treat metadata, lint, type, or link checks as proof of runtime behavior, or an executable example as proof of an agent's routing and follow-through. Use those checks for the claims they can establish.

## Knowledge Boundaries

A capability is behavior offered to consumers, such as placing an order or loading configuration. Its public boundary is a supported consumer interface, not every exported symbol or necessarily the entire application. A pure domain operation can be a capability; no particular language, effect system, service shape, or layer count is required.

Applies to observable contracts, production composition, test fidelity, evidence selection, and readable scenarios. Test-runner APIs, red-green-refactor workflow, CI orchestration, coverage thresholds, and benchmarking are outside this principle.

## Verification choices

- **Formal verification.** Could a reachable state, competing event order or failure to make progress break a consequential promise that examples leave uncertain? A bounded model can expose such a path before code exists.
- **Property-based testing.** Could varied inputs or histories break a named law at an executable boundary? Use independent expectations and a bounded generator when examples leave meaningful gaps. A design may identify a useful property for later implementation.

Either, both or neither may fit. In one or two sentences, name both methods and tie each choice to the specific risk it covers or why a simpler check suffices. Counts and pass results alone leave the reason unclear. Distinguish checks run or reused from checks proposed, deferred or blocked. If blocked, name the missing evidence.

## Patterns

Judge each test against two changes: breaking the promised behavior must fail it; rearranging internals while preserving that behavior must leave it passing.

Choose the cheapest existing executable evidence that can expose the consequential failure. If a practical reproduction is unavailable, name the missing proof and use the closest useful check; an expensive harness is justified by the risk it covers, not by a desire to label the work tested. TDD owns the ordering of a selected failing-first cycle; this principle judges the evidence without imposing that cycle on every change.

Verification does not automatically justify a permanent CI test. A temporary reproducer, script, or observed runtime check can supply task evidence; retain new test code only when it meets the rule above, and report the proof and any remaining gap. Apply the same bar to review requests: name the missed regression and why existing enforcement misses it. No new permanent test is a valid outcome. Do not weaken an existing test to hide a failure.

Exercise domain rules and application orchestration through their real composition. In an effect system, supply controlled external capabilities while retaining the relevant production layers, failure handling, scopes, and cancellation behavior. Broaden to an adapter, runtime, API, CLI, UI, or deployed journey when a named guarantee belongs there.

Strengthen an existing scenario when it answers the same confidence question clearly. Stop adding tests when the selected consequential contracts have sufficient evidence; an untested helper, branch, or input combination alone is not a gap.

## Gotchas

- Mocking each service leaves only configured answers flowing through configured expectations. Assemble the relevant production capability and substitute true external edges.
- Treating public-contract testing as a full-stack requirement makes every assertion expensive and fragile. Use the closest composition that owns the claimed guarantee.
- Treating every exported function as a separate obligation duplicates proof and penalizes refactoring. Require a distinct contract or consequential risk.
- A substitute that omits relevant constraints, ordering, retries, or cleanup admits impossible production behavior. Raise fidelity or exercise the real resource owner.
- Expected values computed with production logic can share its defect. State outcomes independently and confirm the test detects the intended break.
- Broad fixtures, nested hooks, or flag-heavy helpers hide why a scenario behaves differently. Keep causal details local and extract narrow mechanics or lifecycle cleanup.

## References

- [`references/test-levels-and-evidence.md`](./references/test-levels-and-evidence.md): Read when: choosing test level, crediting static/dependency guarantees, retaining or reducing tests, or separating deterministic suites from live evaluation.
- [`references/seams-substitutes-and-interactions.md`](./references/seams-substitutes-and-interactions.md): Read when: composing effect or service layers, replacing collaborators, or asserting interactions and lifecycle behavior.
- [`references/persistence-and-generated-data.md`](./references/persistence-and-generated-data.md): Read when: choosing database fidelity, constructing domain values, or selecting and bounding property-based tests.
- [`references/readable-self-contained-tests.md`](./references/readable-self-contained-tests.md): Read when: designing fixtures, helpers, shared hooks, parameterized examples, or independent expectations.
