---
name: tdd
description: Run deliberately selected fail-fix-refactor-verify cycles across programming languages and frameworks. Use when the user explicitly requests TDD/test-first work, or a bug has an obvious cheap local regression target; ordinary feature work does not automatically require this mode.
disable-model-invocation: true
---

## Rules

- Select a small caller-visible behavior and the narrowest existing practical executable check.
- Within a selected TDD cycle, write the failing test before production code, confirm the intended failure, make the smallest green change, then refactor.
- Re-run the focused check after meaningful changes, then run the task's stated completion checks and mandatory project gates.

## Constraints

- Do not treat every feature request or desire for safer delivery as a request for strict TDD.
- Do not build broad harnesses, brittle mocks, slow end-to-end infrastructure, or unrelated fixtures solely to obtain a red-green trail.
- Do not batch all tests first and implementation later within a selected cycle, or mix refactoring into the red step.
- Do not claim a failing-then-passing cycle without demonstrating it. When a practical failing-first path is unavailable, report that limit and the closest useful verification instead.
- Follow the consuming project's language, framework, and test conventions; do not require a particular runtime, dependency-injection model, or test runner.

## Requirements

Inputs:

- selected behavior or bug, its intended outcome, and the public boundary that owns it
- an existing practical test target or executable reproduction, or enough context to establish why one is unavailable
- stated completion checks and required project gates

In scope: deliberate red-green-refactor work, cheap behavior-first regression tests, and post-green refactoring.

Out of scope: universal test-first mandates, implementation-detail tests, coverage targets, broad benchmarking, and creating an expensive test environment for a small fix.

Use the consuming project's existing test runner, supported dependency seams, and applicable language/framework guidance. Match its installed versions and async or resource-lifecycle conventions; do not add a runner merely to follow this skill.

Read [Test Capabilities](../principle-test-capabilities/SKILL.md) in full and follow its guidance for test boundaries, production composition, substitute fidelity, evidence selection, and permanent-test retention. For a property-based cycle, also read its [generated-data guidance](../principle-test-capabilities/references/persistence-and-generated-data.md#property-based-testing). This skill owns the selected red-green-refactor cycle, not a separate testing policy.

Read only the reference owning the current question:

| Question                                          | Reference                                                |
| ------------------------------------------------- | -------------------------------------------------------- |
| Does this test establish behavior?                | [Test quality](references/test-quality.md)               |
| Which dependencies may be replaced?               | [Mocking boundaries](references/mocking-boundaries.md)   |
| Which cleanup is useful after green?              | [Refactoring signals](references/refactoring-signals.md) |
| Is the interface making tests unnecessarily hard? | [Interface design](references/interface-design.md)       |

## Workflow

1. Confirm the selected behavior and choose the smallest existing executable reproduction. If a practical red-green path is unavailable, use the closest useful check and state the limit; do not manufacture a harness to satisfy the mode.
   Apply the [verification choices](../principle-test-capabilities/SKILL.md#verification-choices) from the required reading. A model trace can inform the failing test. In the result, briefly explain why you used or skipped formal verification and property-based testing. Cover the assignment once across all cycles.
2. Run `RED`: write one focused example or property and confirm it fails because of the intended missing or broken behavior. For a property, capture the counterexample/replay information and confirm it violates the selected law. Fix setup noise before proceeding.
3. Run `GREEN`: implement the smallest change satisfying that behavior while preserving neighboring contracts.
4. Run `REFACTOR`: improve structure after green and rerun the relevant check after meaningful changes.
5. Run `VERIFY`: repeat for remaining selected behaviors, then run the stated completion checks and mandatory project gates. Apply Test Capabilities' retention bar to new checks; temporary proof need not become permanent suite code. Broaden only for a distinct newly exposed consequential risk or failure; a fresh reviewer does not create another acceptance bar.

When called by a coordinator, return the changed behavior, test and production changes, actual commands/results, evidence limits, and remaining scope. The caller resumes integration and owns the original requested outcome; a completed cycle establishes only the behavior it exercised.

## Gotchas

- If the red test fails because of setup rather than the behavior gap, the cycle chases the harness. Correct the reproduction until its failure identifies the real defect.
- If one cycle bundles unrelated behaviors, the green step becomes a speculative rewrite. Choose a coherent observable change.
- If refactoring starts during red, diagnosis and redesign become indistinguishable. Reach green before changing structure.
- If a tiny fix requires slow end-to-end setup just to satisfy TDD, the workflow costs more than its evidence. Use a narrower existing check and disclose any missing fail-before proof.

## Deliverables

- corresponding production changes and focused public-behavior tests that meet the retention bar; identify temporary checks removed after verification
- the intended failing-before and passing-after results, or an explicit limit with the closest executable evidence
- stated completion-check results, residual acceptance gaps, and deferred scope

## References

- [Test quality](references/test-quality.md): Read when: deciding whether a test proves behavior or mirrors implementation.
- [Mocking boundaries](references/mocking-boundaries.md): Read when: choosing which external dependency to supply.
- [Refactoring signals](references/refactoring-signals.md): Read when: selecting useful cleanup after green.
- [Interface design](references/interface-design.md): Read when: the public interface makes a focused behavior hard to exercise.
