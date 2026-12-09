# Durable execution

Choose durability from the required lifetime of intent. Use an entity when per-identity coordination is central, a workflow when orchestration must survive execution loss, and ordinary scoped work when process lifetime is sufficient. Avoid introducing distributed machinery solely because the library offers it.

Treat persisted identities and schemas as protocols with existing consumers: entity and workflow names, command keys, payloads, results, and logical step identity. Decide how deployed changes interact with in-flight work. An implementation rename may be a data-compatibility change.

Identify authoritative state and how it is reconstructed. Activation-local memory is useful for coordination or caching only when losing it does not lose committed domain facts. Local serialization does not enforce a business rule spanning owners. When that rule or a sequence of effects determines the durability choice, read the complete [Correctness by Construction](../../principle-correctness-by-construction/SKILL.md) entrypoint (reuse a full read still in context), follow its applicable guidance, and load only resources needed to identify the enforcing owner and mechanism.

Choose the replay boundary around one logical external action. Keep downstream idempotency identity stable across its attempts, and distinguish a repeated attempt from newly authorized intent. Compensation belongs to business policy: it may require a new action with its own failures and cannot substitute for atomicity or replay safety.

Make caller acknowledgments truthful: submission, durable acceptance, and successful completion are different contracts. Local interruption is not evidence that a remote write stopped. Decide how callers observe progress and reconcile unknown outcomes under the same logical operation identity.

**Tradeoff:** check persistence, interruption, and delivery semantics in the sources for the installed library and the configured store or transport. Exercise restart or handoff at the owning boundary only when the application promises behavior that existing evidence does not establish; do not re-test engine mechanics.
