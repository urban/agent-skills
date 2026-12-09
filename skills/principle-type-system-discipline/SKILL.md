---
name: principle-type-system-discipline
description: 'Use when designing types, reviewing component APIs or function signatures, or parsing external data in a statically typed language. Encode valid states, distinguish semantic values, derive types from authoritative contracts, and handle variants exhaustively.'
disable-model-invocation: true
---

# Type System Discipline

Make the compiler reject impossible states, mismatched semantic values, and unhandled variants.

- **Model valid combinations.** Use explicit variants for mutually exclusive modes and require dependent values together. Avoid independent booleans and optional fields that admit contradictory states.
- **Distinguish semantic primitives.** Use distinct or branded types when interchanging otherwise identical primitives would be a domain error. Validate at creation.
- **Use one bidirectional schema per boundary contract.** Treat the schema or codec as the source of truth for both the boundary representation and its domain value. Decode and validate on input; encode on output. Apply this to CLI arguments, environment variables, config files, RPC, persistence, and other boundaries.
- **Keep editing drafts separate from domain values.** A draft may be incomplete or invalid while someone is editing it. Decode it into a validated domain value when it’s ready to apply or submit.
- **Derive from the authority.** Infer types from the owning schema or contract instead of maintaining parallel shapes. Handle every variant; avoid assertions that conceal missing guarantees.

Use the project's compiler checks for static guarantees. Add a targeted type test when losing an important caller-facing rejection or inference guarantee would otherwise go unnoticed.

A valid value does not establish a valid sequence of events or prove that an external effect completed. When a rule depends on order, concurrency, or external facts, read the complete [Correctness by Construction](../principle-correctness-by-construction/SKILL.md) entrypoint (reuse a full read still in context), follow its applicable guidance, and read only supporting resources needed to locate the enforcing owner.

For TypeScript syntax decisions, read [TypeScript Best Practices](../typescript-best-practices/SKILL.md) in full and follow its applicable guidance.

For compiler and analyzer policy or intentional rejection tests, read and follow the optional external `project-hygiene` skill when available through a project/host reference with a stated relative base; otherwise report that guidance as unavailable. Domain representation decisions remain here.
