# Investigate current mechanics

## Entry and inputs

Use after reading the owning `how` entrypoint, for application orientation or a question about current behavior. Inputs are the user's question, relevant conversation, project instructions, repository/revision, and available source and artifacts. Infer a useful scope when possible; ask only when a material ambiguity cannot be resolved by inspection.

## Procedure

1. **Locate the behavior.** Establish the application, relevant revision, and environment if known. For a broad request, find the entrypoints, composition roots, and main user capabilities before choosing one representative action. For focused work, begin with the named action, symbol, symptom, or seam. State a consequential scope assumption briefly and proceed.
2. **Follow the actual composition.** Read the relevant entrypoints, construction/wiring, configuration branches, and concrete implementations. Distinguish packages, runtime processes, deployment units, and logical responsibilities. Expand into related code when the answer depends on it, rather than inventorying the entire repository.
3. **Trace an action end to end.** Follow the initiating event through calls, messages, transformations, persistence, and externally visible results. Include background work or return paths when they affect the question. Use the lenses below selectively. Read related tests as contract examples and existing logs/traces as observations, noting their revision and environment when available. Do not execute them.
4. **Resolve the important interactions.** Check caller and callee, producers and consumers, and the wiring that connects them. Explain the contract, state/resource owner, timing, and failure handling at the relevant seams. Distinguish supported variation from changes that would require rewiring or implementation changes.
5. **Build the explanation and diagrams.** Lead with how the requested behavior happens and the responsibilities that explain it. Use a composition diagram for assembly, sequence for interactions, state diagram for transitions, or data-flow diagram for transformations. Label edges with calls, messages, values, or guarantees; keep sources near the claims they support. Include actual file/symbol locations and short excerpts when useful. Do not turn analytical findings into a mandatory lesson sequence.
6. **Check coverage and return.** Reconcile the account with the inspected wiring, alternative paths, and relevant failures. Name contradictions and untraced edges, and say what could resolve them. For blocked development, explain the current responsibility or contract causing the obstacle without designing its replacement.

## Investigation lenses

| Lens | Questions to answer when relevant |
| --- | --- |
| Composition | What are the parts, and where/how are they assembled? |
| Execution | What initiates the behavior, what runs next, and what is synchronous, queued, or concurrent? |
| Information | Where do values originate, transform, persist, and leave? Which identities link the stages? |
| State and ownership | Who owns state/resources, who can change them, and what determines their lifetime? |
| Contracts | What does each participant expect and guarantee about values, effects, timing, ordering, and failures? Where is that enforced or merely assumed? |
| Seams | What crosses the interaction, what can vary, and which dependencies or lifetimes limit substitution? |
| Constraints | Which invariants, ordering, concurrency, consistency, or lifecycle assumptions hold the behavior together? |
| Failure paths | What happens when dependencies fail, work is cancelled, assumptions break, or only part of the operation completes? |

## Completion and stopping

Complete when the requested behavior or structure is explained through its important responsibilities and connections with traceable evidence. Do not require exhaustive repository coverage.

If a source, dynamic configuration, or external implementation is inaccessible, return the supported portion and its exact limit. If a claim needs fresh execution to settle it, identify that missing evidence and stop that branch; continue independent inspection. Leave code changes, experiments, and historical rationale outside this assignment.
