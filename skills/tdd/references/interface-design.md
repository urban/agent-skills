# Interface Design for Testability

Use this reference when the selected public behavior is unnecessarily hard to exercise. Follow the consuming project's existing architecture and language/framework guidance before changing a contract.

## Diagnose the actual obstacle

- Identify the public boundary that owns the behavior. A domain function can be sufficient; exercising a public contract does not require starting the whole application.
- Separate genuine external uncertainty from deterministic internal behavior. Prefer an existing supported way to supply external dependencies.
- Keep domain results and failures observable through the public contract. Avoid changing visibility or adding hooks solely to inspect internal steps.
- Keep resource construction, lifetime, and cleanup with their production owner so the test exercises the semantics it claims.
- Preserve accepted consumer contracts. A testability problem alone does not authorize a public API redesign.

## Example

For invoice calculation, exercise the production operation with valid invoice inputs and the relevant real calculations. If tax rules come from an external provider, supply them through the project's existing dependency boundary and assert a requirement-derived total or documented failure. If the defect is in the provider adapter, exercise that adapter instead of replacing it.

When a tiny repair would require a broad redesign or new environment merely to obtain a failing test, look for a narrower existing executable check. Report the evidence limit if no practical failing-first path exists; return any consequential interface change as a decision outside the current repair unless already authorized.
