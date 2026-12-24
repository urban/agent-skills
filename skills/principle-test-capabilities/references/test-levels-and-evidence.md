# Test levels and evidence

## Choose from the confidence question

Choose the closest public production boundary that can expose a consequential error in the claim. Usually this is a service or application capability with real internal composition and supplied external dependencies. Black-box describes the observation, not the number of processes or the size of the environment.

Use the existing narrow executable check before building another harness. Choose additional evidence for distinct gaps, not as a mandatory testing pyramid:

| Claim | Sufficient evidence to consider |
| --- | --- |
| Statically enforced shapes, argument distinctions, or exhaustive handling | The project's actual compiler/analyzer checks; targeted type tests when inference or rejection is itself a supported public contract |
| A distinct pure invariant or domain law | Focused examples or a non-vacuous property with independent expectations |
| Application policy, validation, or typed failure handling | Production capability with real internal collaborators and controlled external responses |
| Adapter request encoding, response decoding, or error mapping | Production adapter with independent protocol request/reply fixtures or a focused local protocol harness |
| Persistence constraints, transactions, native-process lifecycle, restart, or shutdown | Focused integration with the relevant real local runtime/resource owner |
| Routing, serialization, middleware, or UI interaction | The public entrypoint and composition that own that behavior |
| A critical deployed journey or deployment interaction | Selected end-to-end evidence |
| Model factuality, template fidelity, or provider quality/drift | Separately invoked, bounded live evaluation against stated criteria |

These are alternatives selected by risk; a change does not owe evidence at every row. A service fixture cannot establish adapter compatibility, a map cannot establish database constraints, and a model-shaped fixture cannot establish model truth. Keep the actual owner real when its behavior is the claim.

Use static enforcement as the foundation and fast composed capability tests as the usual runtime feedback. Add resource integration and critical journeys for guarantees owned there. This is a layered portfolio, not a unit/integration/E2E ratio: resource cost and diagnostic signal matter more than the number of modules exercised. Properties are a technique within these levels, not another required tier.

Protocol fixtures should encode the external specification or a known raw exchange independently of the production serializer. Share a small contract check when implementations must preserve the same observable semantics; avoid building a generic conformance framework for every interface.

## When a design model supplies evidence

For a guarded transition, ask what would catch a wrong guard. A machine may centralize the rule that only the current request can publish a preview. Checking its reachable transitions against that independent rule can catch a missing identity check and replace repeated examples within the checked bounds. Keep a production check if the adapter could pass the wrong request ID or publish outside the machine.

If the claim relies on a model, read the complete [Correctness by Construction](../../principle-correctness-by-construction/SKILL.md) entrypoint (reuse a full read still in context), follow its guidance on assumptions and correspondence, and load only resources needed for the claim. A passing model does not show that production writes are atomic or that cancellation stops a remote effect. If a consequential gap remains, use the smallest check through the production composition that owns the guarantee. For example, use controlled responses to replay an old request finishing last through the production capability that decides which result to accept. Keep a check only if it meets the same retention bar as any other test.

## Tests usually not worth retaining

- Runtime assertions that merely repeat enforced internal types: required fields, argument types, branded distinctions, or exhaustive variants. Do not manufacture impossible internal inputs with casts; test rejection at an actual uncontrolled boundary instead.
- Dependency or framework mechanics already promised by that dependency. For retries, test the application's eligibility, operation identity, or recovery policy when consequential, rather than re-proving the retry combinator.
- Trivial getters, constant assertions, identity wrappers, and pass-throughs without a distinct consequential contract. A pass-through carrying authorization or protocol data can have such a contract.
- Copies of the same rule at every helper, service, API, and UI layer; incidental interaction assertions; broad snapshots without a specific reviewed contract.

Compiler acceptance does not establish correct values, runtime validation, or completed effects. Schema configuration and custom transformations remain application choices. Select representative valid/invalid classes and boundary values for consequential differences; do not enumerate every field, built-in validator case, or combination.

## Confidence per test

- Map proposed scenarios to acceptance criteria and consequential risks. One coherent scenario can cover several criteria; no one-to-one mapping is required.
- Reuse or strengthen an existing scenario when it can expose the risk clearly. Keep failure messages specific enough to identify the broken contract.
- Keep cross-layer overlap only when it catches a distinct consequential failure, such as real database constraints or deployed routing.
- Keep scenarios independent and deterministic. A single giant journey with unrelated assertions is not a substitute for a small reliable suite.
- Prefer controlled setup and visible outcomes over sleeps, elaborate harnesses, or diagnostic assertions that merely freeze implementation details.

## Observable evidence

Keep a claim within the evidence's reach:

- A failing regression check reproduces a defect only when its failure comes from the reported behavior. Import, fixture, environment, and runner failures need diagnosis before they can support that claim.
- A passing check establishes its exercised cases and composition. For a claimed failing-before/passing-after repair, retain the actual results and confirm that the expectation was not weakened to obtain green.
- Metadata, formatting, lint, type, and link checks establish their respective static properties. They do not establish runtime behavior or successful agent coordination.
- Assess agent routing and follow-through with a representative assignment and observable actions/results. A written walkthrough can identify instruction gaps but does not demonstrate execution.

When a practical reproduction cannot be run, report the blocked claim, its cause, and the closest executable evidence available. Keep the remaining uncertainty visible instead of relabeling a partial check as full verification.

Prefer evidence a caller or operator could observe:

- returned value or typed failure
- persisted row or domain state loaded through a public query
- emitted event, message, or job
- rendered HTTP/CLI/UI response
- captured outbound protocol request at a boundary harness
- acquired and released resource

An exact interaction is observable when the interaction is the product or protocol contract. For example, an adapter contract may require one particular HTTP method, path, serialized body, idempotency key, or cleanup call. Internal helper call count is not equivalent.

## Suite roles

Keep live external checks separately named and explicitly invoked; routine test, check, and build commands should remain deterministic and should not download models or corpus inputs. Live checks provide evidence about credentials, deployment, provider compatibility, and model quality. Name the question, cases, evaluation criteria, and run/time limit before running them. A smoke test establishes connectivity or compatibility, not broad output quality.

Unknown provider feasibility warrants an early bounded probe of the disputed real mechanism. Do not defer that uncertainty behind fixtures until final verification. Exhausting an evaluation limit leaves an explicit evidence gap; it does not make acceptance pass or justify silently expanding the experiment.
