---
name: principle-correctness-by-construction
description: Choose representations, transitions, ownership, and enforcement mechanisms that preserve domain rules. Use when designing or reviewing stateful behavior, concurrency, effects, or architecture before or during implementation.
disable-model-invocation: true
---

# Correctness by Construction

Make consequential violations difficult or impossible to express through the supported operations. Start with the domain rule, then choose the structure and enforcement that can preserve it.

## Rules

- **Identify the guarantee before its mechanism.** State what must remain true, which outcomes are forbidden, and what progress or recovery callers require. Distinguish a rule about one value from a rule spanning entities, effects, time, or concurrent actors. Challenge ambiguous terms with concrete scenarios before committing to a representation or technology.
- **Design both states and transitions.** A valid state shape does not establish a valid history. When order changes the outcome, prefer an explicit state machine. Use a statechart to expose shared transitions, nested states or concurrent activity. Name the owner, event, guard and effect for each consequential transition. Model failure, cancellation, retry and uncertain outcomes when they affect caller decisions. Incomplete editing drafts need not satisfy submitted domain invariants.
- **Enforce where violation can occur.** Prefer representations and supported operations that preserve the rule over repeated caller checks. Validate uncontrolled inputs at their boundary. Cross-entity or temporal rules may need database constraints, transactions, atomic updates, resource ownership, or a durable protocol; a local type or preflight check cannot govern every writer or interleaving. Choose architecture and technology by the required guarantees and their actual limits.
- **Make effects and authority explicit.** Keep state decisions and effect ownership understandable together. Pure transitions and explicit commands can reduce the reasoning burden, while an owning capability coordinates execution, completion, cleanup, and recovery. A transition to success must depend on the fact the contract promises: constructing a typed `Saved` value alone does not establish that persistence completed.
- **Check the machine first.** Trace which events can reach each consequential transition and what happens on both sides of its guard. Look for missing exits, conflicting guards and writers that bypass the machine. If the owner enforces the rule on every path, avoid a second model for the same decision. Check unresolved orderings or progress claims before depending on them.
- **Keep evidence connected to the claim.** State assumptions, bounds, omitted behavior, and what the check actually establishes. When a model describes an implementation, preserve the correspondence between its states and actions and the real operations, including atomicity. Use a counterexample to focus verification on a consequential gap at the real owner. Update the model or contract only for a justified correction or accepted behavior change, never merely to obtain a pass.

## Constraints

- Types, functional architecture, effect systems, and ownership mechanisms each enforce particular properties; none establishes all business behavior or the adequacy of the domain rules.
- A checked design model establishes a result about that model under its assumptions and bounds. Production correctness additionally depends on faithful implementation and evidence at the owning boundaries. Progress claims may depend on scheduling, availability, or fairness assumptions that safety claims do not need.
- Do not require a new stack, state-machine library, formal specification, artifact, separate agent, or approval gate for routine work. Keep ordinary local code when it already expresses and preserves the rule clearly.
- An adversarial or fresh-context review may challenge the contract, model, assumptions, and possible counterexamples. It supplies findings to reconcile against evidence, not proof, and does not authorize delegation or additional work.

## Ownership and companion guidance

Use these companions only for the named decision. Read each selected complete `SKILL.md` (reuse a full read still in context), follow its guidance, and load only the supporting resources needed for the assignment.

- For valid variants, semantic value distinctions, authoritative boundary schemas, and compile-time rejection, read [Type System Discipline](../principle-type-system-discipline/SKILL.md). It owns those representation contracts.
- For capability contracts, module seams, persistence, transactions, or resource owners, read [Architecture](../architecture/SKILL.md). It owns placement and coordination of the enforcement.
- For a consequential ordering or progress question that examples cannot settle, read [Formal Verification](../formal-verification/SKILL.md). It owns bounded searches, counterexamples and checking correspondence with the implementation.
- For executable evidence, production composition, and substitute fidelity, read [Test Capabilities](../principle-test-capabilities/SKILL.md). It owns how tests support behavioral claims.

## Gotchas

- A union that includes only valid snapshots can still be reached through an invalid sequence. Check the transition and effect that justify entering each consequential state.
- Disabling a button does not enforce an invariant against another client, worker, or concurrent request. Put enforcement with the authoritative writer or resource owner.
- Cancellation of local work may leave a remote action completed or uncertain; a retry can duplicate it. Preserve the contract's operation identity and recovery semantics.
- A model that treats a read and write as one atomic action can hide the production race. A passing checker or a second reviewer cannot repair a false assumption.
