# Mocking Boundaries

Use this reference when the selected cycle needs controlled dependencies. Follow the entrypoint's required Test Capabilities guidance; use the consuming project's supported seams rather than introducing a particular service or injection model.

## Compose the reproduction

Keep the domain rules and relevant internal orchestration real. Control genuine external uncertainty such as a remote API, filesystem, database, clock, or randomness only with the fidelity the claim requires. If the defect concerns a database constraint, transaction, protocol adapter, or resource lifecycle, keep that owner real or use a focused harness that can expose the actual failure.

Use existing constructors, parameters, interfaces, fixtures, or framework facilities to supply those dependencies. Add a new seam only when the public behavior genuinely needs one; avoid exporting private helpers or creating abstractions merely for a spy.

## Example boundary choice

For an order capability that returns a confirmation after an external payment succeeds, exercise the real order validation, amount calculation, and confirmation construction. Supply a controlled payment response at the external edge and assert the documented confirmation. For a declined payment, supply the external decline and assert the capability's promised failure and observable state.

A separate claim about payment request encoding needs the real adapter and independent protocol evidence. Replacing that adapter cannot establish its encoding behavior. Similarly, a substitute that accepts impossible states can conceal the defect being reproduced.

Keep the scenario's inputs, supplied responses, action, and expected outcome visible together. Internal collaborator calls are evidence only when those interactions are themselves the public contract.
