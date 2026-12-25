---
name: formal-verification
description: Model-check consequential event orderings before implementation, investigate counterexamples, and check that running code still honors a verified design. Select for state machines, races, retries, progress, model drift, or an explicit verification request.
disable-model-invocation: true
---

# Formal Verification

Start with one promise a user or caller depends on. Give a concrete example of the harm if it breaks. Use the requested target or, for an open assessment, choose a high-impact rule that existing enforcement and tests reach poorly.

## Rules

- Recover the intended outcome, existing design or code revision, decisions and reasons, relevant checks, edit authority and the question to settle. Distinguish an accepted promise from a proposed one. Check competing proposals separately when the result could resolve a choice.
- When choosing evidence, read [Test Capabilities](../principle-test-capabilities/SKILL.md#verification-choices) in full, follow it and read only supporting resources needed for the assignment. Consider formal verification and property-based testing independently. Combine them when event order and real inputs pose distinct risks. Return a brief reason for using or skipping each to the user or calling workflow.
- Prefer checking the project's statechart or transition code directly. Reuse a current check that settles the promise. Build a separate model only for a gap such as an unmodeled actor, delivery assumption or interleaving. For TypeScript, prefer [TLA-TS](references/tla-ts.md) when a separate model is needed and it covers the behavior. Use a supported code-level verifier or proof assistant for proofs beyond finite bounds.
- Keep a human-readable path from each promise to the action or observation that would break it. Explain results in the caller's terms, including assumptions, exclusions, reproduction and the decision they affect.

## Workflow

- For a proposed design or a question about possible histories, follow [Check a model](playbooks/model-check.md). Return a counterexample or scoped result before committing to the dependent design.
- For code that exists, a model that may have drifted, or a generated test, follow [Check the implementation](playbooks/implementation.md). It calls the model procedure only when needed. A design-only assignment ends with design evidence.
- For an existing proof, use its project instructions and pinned verifier. Check the exact statement, hypotheses, trusted assumptions and unresolved obligations. Report a proof only when the verifier accepts the intended claim with those dependencies disclosed.

## Constraints

- A sketch, manual walkthrough, checker run, proof and generated test support different claims. Never report a stronger result than the evidence permits. A model can omit a real event, and the wrong promise can hold in every state.
- Preserve the contract and meaningful failure paths. Only change a promise on evidence of a corrected interpretation or an authorized product decision. Explain reductions in scope. An unanswered design question blocks only work that depends on it.
- Use scratch space for experiments. Review or design scope grants no product edits. Keep durable checks with the project's existing owners when in scope. No required new framework, separate project skill, CI job or approval round.

## Gotchas

- An untriggered condition can make an implication pass. Show the trigger is reachable and the check can reject a plausible defect.
- An available exit, an eventual exit and an exit the user can actually operate are three different claims. Check each one the user depends on.
