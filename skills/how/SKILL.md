---
name: how
description: Investigate how an application or subsystem works today, tracing composition, behavior, information flow, ownership, contracts, seams, and failure paths. Use for codebase orientation, implementation walkthroughs, or understanding the system around blocked development; returns a grounded explanation without running or changing the application.
disable-model-invocation: true
---

# How

Explain how the current implementation produces the behavior in question, where its important responsibilities sit, and which connections matter. This skill owns investigation of present mechanics; teaching and historical rationale are separate responsibilities.

## Rules

- Scope the investigation to the user's question and actual revision. Follow behavior across relevant participants rather than treating the directory tree as the architecture.
- Ground meaningful claims and diagram connections in inspectable sources. Separate explicit declarations, behavior inferred from implementation, and observations in existing runtime artifacts; a test assertion records an expectation, not evidence that the test passed.
- Explain a seam through what crosses it, what the participants expect and guarantee, who owns the interaction, and what can vary there. A drawn box or injectable parameter alone does not establish an independently replaceable capability.
- Describe the architecture that exists, including inconsistencies. Names, comments, types, and architecture documents may disagree with wiring and behavior.
- Identify known unknowns, why they matter to the question, and the evidence that could resolve them. Keep unsupported branches visible instead of completing a plausible story.

## Constraints

- Read-only: use file, search, history, and existing-artifact inspection. Do not modify files, execute application code or tests, start services, run builds or benchmarks, install dependencies, or trigger operations to obtain fresh runtime evidence. Avoid inspection commands that import or initialize project code.
- Do not claim static inspection proves live behavior, an unrun test passes, or a configuration branch is active in an unknown environment.
- Do not infer authors' motives from the implementation, propose a future architecture, or begin a fix under this skill. An explanation of the current obstacle does not authorize changing it.
- No required report file, codebase map, tracker update, or separate agent. Delegation, when permitted, preserves these restrictions.

## Workflow

Read and follow [Investigate current mechanics](playbooks/investigate.md) for broad orientation or a focused behavior, seam, or ownership question. Select only the lenses needed for that assignment.

## Result

Return the scoped explanation and useful analytical diagrams with source locations, revision/environment limits, and consequential known unknowns. Match the form to the question rather than filling a universal report template. When called by another skill, return findings and evidence for that caller to use; it retains ownership of the original outcome.

## Gotchas

- An import graph shows dependencies, not necessarily runtime calls or information flow. Verify the kind and direction of each connection.
- An interface can promise more than its implementation guarantees. Read callers, concrete wiring, and failure handling before describing the contract as enforced.
- A happy-path trace can hide the reason development is blocked. Inspect relevant cancellation, retry, partial completion, and cleanup paths.
