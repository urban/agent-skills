# Correctness by Construction: draft and continuation handoff

Status: draft for Urban's review, 2026-12-04. Draft creation and a commit are authorized. Integration into existing skills is proposed and remains unimplemented; Urban wants to review this draft before approving that work.

## Purpose and settled scope

The proposed [Correctness by Construction principle](../skills/principle-correctness-by-construction/SKILL.md) connects domain rules to representations, permitted transitions, ownership, and enforcement mechanisms. The goal extends beyond UI or checking finished code: make invalid behavior harder to express while deciding the design, architecture, and technology, then preserve those guarantees through implementation.

Urban favors functional programming, TypeScript, Effect, and Rust for their ability to encode and enforce particular guarantees. These are useful options, not required stacks or migration targets. Elm Architecture and explicit state machines are examples of making state and change explicit; neither is mandatory. Expected failures, recovery, and incomplete editing states must remain representable rather than being excluded as inconvenient exceptions.

The discussion began with independent/adversarial code review and Addy Osmani's doubt-driven development. This assignment deliberately stops at a shared principle and this handoff. A code-review skill, its orchestration policy, and its integration remain separate decisions in the main conversation.

The central distinction is between **valid snapshots** and **valid histories**. A union can exclude contradictory screen states while still allowing code to show success before saving, accept an obsolete response after navigation, or repeat an external action after an uncertain outcome. Each rule needs an owner and an enforcement mechanism capable of covering the actual writers, effects, and interleavings.

## What this draft adds

Only these new deliverables are intended:

- The compact, fully readable principle entrypoint and explicit-only host policy in its skill directory.
- This local Markdown continuation record under `specs/`. There was no existing `specs/` directory at draft creation; the filename follows the repository's descriptive kebab-case Markdown style.

No existing skill, caller, README, checker, executable helper, dependency, or runtime configuration is changed by this assignment. The skill has no new playbook, formal-tool wrapper, required artifact schema, or mandatory review loop.

### Discovery caveat

Absence of new references does **not** isolate this draft from existing workflows. Both [Work Mode's principle discovery](../skills/work-mode/SKILL.md#principles) and [Architecture's principle discovery](../skills/architecture/SKILL.md#principles) already require reading every sibling `principle-*` entrypoint, including symlinks. Those explicit calls can therefore read this draft even though its metadata disables implicit host invocation. The draft note communicates review status but is not a discovery exclusion mechanism. Do not describe the addition as inert or undiscoverable.

If review requires complete behavioral isolation, decide whether to keep the candidate outside the installed pack until acceptance or adopt an explicit draft exclusion policy. Neither change is authorized by this draft assignment. The current requested placement preserves the normal shared-principle layout and exposes this consequence for review.

## Existing ownership and overlap

The linked files below were inspected as source material for authoring, not activated as full execution workflows.

| Existing owner | Existing contract | Boundary for this principle |
| --- | --- | --- |
| [Type System Discipline](../skills/principle-type-system-discipline/SKILL.md) | Valid variants, semantic primitive distinctions, one authoritative boundary schema/codec, editing drafts versus submitted values, exhaustive handling, compile-time rejection evidence | Keep these detailed representation rules there. The new principle connects them to transition histories and enforcement beyond one value. |
| [Architecture](../skills/architecture/SKILL.md) and [modules and dependencies](../skills/architecture/references/modules-and-dependencies.md) | Caller contracts before implementation; domain invariants and pure behavior; capability, persistence, resource, transaction, and idempotency ownership | Preserve Architecture's placement and coordination decisions. The new principle asks which guarantee each mechanism must enforce, including when choosing technology. |
| [Test Capabilities](../skills/principle-test-capabilities/SKILL.md) | Contract-grounded observations, real relevant composition, faithful substitutes, meaningful defect detection, evidence limits | Keep test-boundary and fidelity policy there. The new principle adds design-model scope and implementation correspondence without imposing a testing lifecycle. |
| [Interface First](../skills/interface-first/SKILL.md), [design iteration](../skills/interface-first/playbooks/design.md), and [UI contract](../skills/interface-first/references/workflow-contract.md) | Actual application modules, named states/events, behavior and effect ownership, runnable review coverage, scoped feedback and simulation limits | Add transition/reachability reasoning at the interaction decision. A model is neither an operable UI comparison nor evidence of production persistence or acceptance. |
| [Effect Best Practices](../skills/effect-best-practices/SKILL.md) | Effect-specific capability, identity, lifetime, failure, replay, concurrency, and evidence decisions | Preserve library semantics and runtime-specific judgment there. Generic invariants must not become Effect tutorials or invented API guarantees. |
| [Work Mode](../skills/work-mode/SKILL.md), [routing](../skills/work-mode/references/skill-routing.md), and [coordination](../skills/work-mode/references/coordination.md) | Recovered intent and authorization; entry at the current decision; specialist call/return; integration and overall completion | Preserve workflow ownership and host delegation rules. The principle supplies judgment, not another lifecycle, universal handoff, or authority to spawn reviewers. |

## Proposed continuation if Urban approves integration

All changes in this section are recommendations, not executed changes or accepted commitments. A future executor must recover Urban's actual approval scope before editing. For each selected owner below, read its linked complete `SKILL.md`, follow its applicable guidance, and read the named supporting resources for that specific decision. Resolve pack links relative to their containing files; for a delegated executor, the pack is `skills/` relative to the repository working directory. Include the actual goal, current state, settled choices/rationale, authorization, sources, concrete question, and expected result; the caller consumes the result and resumes ownership. A separate agent or chat is not required.

1. **Architecture:** select [Architecture](../skills/architecture/SKILL.md) for guarantee ownership and technology choices, then its [modules/contracts resource](../skills/architecture/references/modules-and-dependencies.md) and, when relevant, [transaction/idempotency resource](../skills/architecture/references/entrypoints-transactions-and-idempotency.md). Add a short explicit call to the new principle at the contract/enforcement decision if it improves routing clarity; discovery already loads it. Ask which rules are construction guarantees, which need runtime coordination, and which remain evidence-dependent. Keep the detailed transaction and seam policy in Architecture.
2. **Interface First:** select [Interface First](../skills/interface-first/SKILL.md), then [design iteration](../skills/interface-first/playbooks/design.md) and the [UI contract](../skills/interface-first/references/workflow-contract.md). Add a conditional call where interaction states, asynchronous completion, or recovery are being designed. Record meaningful transition preconditions and effect completion facts in the existing affected record, rather than creating a second state catalog. Permit a small behavior model before production implementation when it resolves a real uncertainty; preserve the requirement that actual component review/fidelity operates actual modules. Model findings return to the owning design/plan with their limits.
3. **Type System Discipline:** select [Type System Discipline](../skills/principle-type-system-discipline/SKILL.md) for representation choices. Consider one concise boundary statement or conditional call for rules involving histories, concurrency, or external facts. Retain its current authority over variants, semantic values, schemas, and drafts. Avoid copying the new principle's full enforcement taxonomy into it.
4. **Test Capabilities:** select [Test Capabilities](../skills/principle-test-capabilities/SKILL.md) for evidence selection, then [test levels and evidence](../skills/principle-test-capabilities/references/test-levels-and-evidence.md) or [persistence and generated data](../skills/principle-test-capabilities/references/persistence-and-generated-data.md) only as needed. Consider a short conditional link for model/implementation correspondence and bounded verification. Preserve independent expectations, real production composition, and checks that can expose the intended failure. Formal-model success cannot replace evidence for a real persistence or cancellation claim.
5. **Effect:** select [Effect Best Practices](../skills/effect-best-practices/SKILL.md) for Effect-specific decisions; inspect [representations and failures](../skills/effect-best-practices/topics/representations-and-failures.md), [lifetime and isolation](../skills/effect-best-practices/topics/lifetime-and-isolation.md), [reactive state](../skills/effect-best-practices/topics/reactive-state.md), [durable execution](../skills/effect-best-practices/topics/durable-execution.md), or [testing](../skills/effect-best-practices/topics/testing.md) by the actual question. These already cover many relevant judgments. Prefer a narrow call from the topic where generic invariant reasoning is needed over duplicating the same call in every topic. Distinguish logical operation identity, local cancellation, remote completion, and cross-owner consistency using installed library semantics.
6. **Work Mode specification and planning:** select [Work Mode](../skills/work-mode/SKILL.md) for workflow changes, then [specification](../skills/work-mode/playbooks/specification.md) or [planning](../skills/work-mode/playbooks/planning.md). Consider prompting for consequential invariants, forbidden histories, owner/enforcement, and evidence before committing dependent implementation. Put a conditional principle call at that decision only where the existing shared-principle discovery is insufficiently clear. Reuse existing contracts and records, keep formal modeling optional, and preserve direct execution for already executable work. Do not create a new mandatory phase, approval gate, or universal artifact. Update [routing](../skills/work-mode/references/skill-routing.md) only if a real selection ambiguity remains; coordination needs no new delegation policy for this principle.

## Validation and acceptance evidence

For this draft, run `pnpm run check-frontmatter` and `pnpm run check-markdown-links` from the repository root. Review the diff and staged paths to confirm that only the new skill and this handoff enter the commit. These checks establish metadata/link consistency and scope; they do not establish behavior, host routing, user approval, or production correctness. No executable helper or checker changes warrant tool tests or typechecking in this assignment.

Draft validation on 2026-12-04: both commands passed. The frontmatter check covered 17 skills and host policies; the Markdown check covered 90 files and 262 local links/fragments. Content was inspected against the ownership map and the probes below. No independent agent/host behavioral evaluation or formal verification was performed.

The following are review probes for the draft and proposed integration, not claims that independent behavioral evaluations have run:

| Probe | Expected judgment / acceptance evidence |
| --- | --- |
| Two booleans permit contradictory modes | Use the existing Type System Discipline owner for valid variants; avoid adding a second representation contract. |
| Success screen appears before the write completes | Distinguish a valid view shape from a valid transition history; require the promised completion fact at the owning boundary. |
| Response for an old selection arrives last | Model selection/request identity and reversed completion order; preserve newer accepted intent. |
| Two workers pass the same availability check | Identify the shared invariant and authoritative atomic enforcement; a preflight check or UI guard is inadequate. |
| Cancellation races with a remote write, then retry | Represent uncertainty and legitimate recovery; retain logical identity and establish repeat safety at the effect owner. |
| A short local edit has no consequential temporal rule | Keep the existing simple implementation; no formal model, new stack, artifact pack, or separate reviewer is required. |
| A bounded model passes while production splits its atomic step | State the model's bounds/assumptions and unresolved refinement gap; replay meaningful counterexamples and exercise the actual owner. |
| A fresh reviewer agrees with the model | Treat agreement as review evidence with limits, not proof or new authorization. |

If integration is approved, use realistic assignments against the changed calling procedures to assess selection and follow-through. Check whether the executor identifies the right guarantee and enforcement owner, preserves evidence limits, returns from specialists, and avoids unnecessary process. Show an intended broken variant is caught when practical. Do not add prose-matching tests or describe this authoring review as independent forward-testing.

## Open review choices and stopping condition

- Is the shared judgment useful enough beyond the existing owners to justify this new principle, or should some of it remain local? The proposed justification is the same state/history/enforcement decision across architecture, UI, effects, and preimplementation planning.
- Is the name's strong promise acceptable with the explicit limits, or would a narrower title communicate the intended scope better?
- Should a draft remain discoverable in the installed pack during review? The current placement follows the requested new skill scope; isolation requires a separate decision.
- Which caller edits actually improve decisions after realistic evaluation? The continuation list is a candidate map, not a requirement to touch every owner.
- Does formal verification eventually need a separate capability? This draft supplies limits and selection judgment only; it neither installs formal tooling nor claims that capability exists.

The draft assignment ends with checked new files and a draft-oriented commit. Report actual check results and commit identity to the coordinator. Stop before existing-skill integration; Urban's review is an explicit scope boundary for this continuation, not a new universal approval policy.

## Research precedents

These sources informed the draft; they are neither pack dependencies nor governing instructions. Inspected 2026-12-04; links track upstream branches and may change.

- [PStack: Model the Domain](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-model-the-domain/SKILL.md): encode domain structure and transitions where they remove scattered conditionals; keep simple code when an abstraction adds no value.
- [PStack: Create Formal Verification Skill](https://github.com/cursor/plugins/blob/main/pstack/skills/create-formal-verification-skill/SKILL.md): choose verification by the property, align models with code, demonstrate meaningful failure, and preserve bounds, assumptions, reproducibility, and maintenance. This draft does not adopt its skill-generation workflow or default formal tool.
- [PStack: Statechart](https://github.com/cursor/plugins/blob/main/pstack/skills/statechart/SKILL.md): explain invariant violations as paths and replay model counterexamples against real code. This draft does not import its visualization tooling or install policy.
- [Addy Osmani: Doubt-Driven Development](https://github.com/addyosmani/agent-skills/blob/main/skills/doubt-driven-development/SKILL.md): challenge an artifact against its contract in a fresh context, reconcile findings, and bound repeated review. Mandatory agent spawning, cross-model offers, and review cycles are not adopted.
- [Addy Osmani: Constraint-Driven Development](https://github.com/addyosmani/agent-skills/blob/main/skills/constraint-driven-development/SKILL.md): make agreed constraints mechanically checkable and resist weakening checks to obtain a pass. Its universal floor, thresholds, and document/interview workflow are not adopted.
- [Matt Pocock: Domain Modeling](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md): sharpen domain terms with concrete scenarios and distinguish domain understanding from implementation assumptions. Its prescribed glossary structure is not adopted.
- [Official Elm Architecture guide](https://guide.elm-lang.org/architecture/): separates Model, View, and Update. It is a useful example of explicit state and transitions, not proof of business correctness or a required implementation stack.
