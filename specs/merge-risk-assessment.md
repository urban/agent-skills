# Change risk assessment and when to involve the user

**Deferred design, updated 2026-12-13.** The original 2026-12-04 question was “Should I merge this?” Merge risk remains one application. This update records a broader question for future work. No implementation, scoring system, approval policy, or automation is authorized by this document.

## What deserves attention?

**Would the user want to participate in this decision before changing direction becomes substantially more expensive?**

Urban wants to delegate routine implementation while retaining meaningful control over product direction, architectural commitments, and how easily people and agents can keep iterating. A change can work exactly as intended and still make the next ten changes harder. The most useful warning may come before anyone writes the code.

Separate two judgments.

1. **Assess the change.** What could fail, what would become harder to change even if it succeeds, and what evidence supports those conclusions?
2. **Decide how to involve the user.** Is there a choice the user can usefully make now, something worth mentioning later, or an existing constraint that prevents proceeding?

The first judgment supplies evidence. The second depends on the user's preferences, settled decisions, project commitments, and actual authorization. The proposed division of responsibility is for an assessor to explain consequences and for the caller, such as [Work Mode](../skills/work-mode/SKILL.md), to choose the response. Packaging remains open.

## Candidate dimensions

The first three dimensions come from the original merge-risk research. The remaining five come from the December 13 discussion. Apply the questions that could affect a decision. No general checklist, numeric score, or threshold has been adopted.

| Dimension | Question | Evidence to look for |
| --- | --- | --- |
| Blast radius | Which capabilities, consumers, and user flows could be affected? | Trace callers, indirect dependencies, configuration, stored data, wire formats, and external consumers. File counts and empty searches can miss important reach. |
| Behavioral complexity | What makes the behavior hard to understand or verify? | Ordering, retries, concurrency, cancellation, transitions, and failure paths. A small diff can change several guarantees. |
| Potential damage | If it fails, who is affected, how badly, and how would they recover? | Data integrity, permissions, critical operations, operational impact, and recovery options. Business criticality may be absent from the repository. |
| Reversibility | If it succeeds and we change our minds, what would it take to switch? | Migrations, compatibility promises, external effects, user expectations, and the last point at which another approach is inexpensive. |
| Architectural direction | Does a local decision establish a precedent or constrain unrelated capabilities? | New dependencies, competing patterns, ownership of shared facts, and whether consumers can still compose or replace the parts independently. |
| Future development cost | What does the next change require a person or agent to discover, edit, coordinate, and verify? | A concrete follow-up task, scattered edits, extra context, weaker guarantees, exceptions, fixtures, manual checks, or new opportunities for drift. |
| Product direction | Does this alter the intended audience, behavior, or core experience? | Compare the proposal with the project's vision, accepted workflows, design targets, and explicit exclusions. |
| Decision confidence | Which consequential assumptions remain unsettled? | Distinguish user decisions, observed evidence, and agent inference. Identify what inspection, a bounded experiment, or human judgment could resolve. |

[Preserve Optionality](../skills/principle-preserve-optionality/SKILL.md) supplies the underlying tradeoff. Compare a plausible alternative with the cost of keeping it available. A one-way door is a choice that becomes expensive to reverse in practice. Reverting code may leave data or downstream commitments intact. Conversely, carrying two implementations indefinitely can consume more options than choosing one.

## Candidate responses

These describe what the caller might do within existing authority. They are examples to evaluate, not a mapping from severity to permission.

| Response | When it helps | Example |
| --- | --- | --- |
| **Proceed** | The decision is settled or local, the evidence is adequate, and the work is authorized. No special interruption. | Fix a regression against an accepted contract and verify affected callers. |
| **Surface** | The user benefits from awareness, but input would not change the current action. Mention the consequence in the normal handoff. | A previously approved migration now has its first external consumer. Future changes will need a compatibility plan. |
| **Consult** | An unresolved choice materially affects direction or future options, and the user's preference would change the approach. Ask before committing to that choice. | A prototype reveals two viable onboarding flows with different commitments about who can use the product. Show the tradeoff while the choice is cheap. |
| **Pause** | A required decision, permission, or prerequisite is missing for a specific action. Identify what would unblock it. | The plan is settled, but deleting the old data is outside the authorized scope. Preserve it and continue permitted verification. |

Consultation asks which direction to take. A pause identifies a boundary the agent cannot cross, even when the preferred direction is clear. Both can apply. Continue unrelated authorized work. Respect explicit review requests and project gates. Do not reopen an approved decision unless new evidence changes its premises.

Try to resolve factual uncertainty from available evidence first. When attention is useful, lead with what changed, why it matters, and when the choice gets harder to undo. Give a recommendation and ask only for the decision needed. For example:

> The proposed offline cache would become a second writable copy of saved searches. Once devices edit both copies, changing course requires reconciling conflicting edits. I recommend a read-only cache for now. Do users need to edit searches offline, or is offline viewing enough? I can continue the display work either way.

A local comparison or focused question may be sufficient. [Open PRs](../skills/work-mode/playbooks/open-prs.md) remains a separate collaboration option subject to its own authorization. Surfacing a concern does not itself require a PR, human sign-off, or a new report.

## When to assess and reassess

- **Before commitment.** Assess a proposed choice against accepted intent and current constraints when it could close off an important alternative. Identify the decision point, such as the first persistent write or public consumer. A proposal can be evaluated before a Git diff exists.
- **During implementation or integration.** Revisit affected conclusions when the actual change exposes new dependencies, assumptions, or consequences. Bind evidence to the inspected proposal or exact revisions, inputs, configuration, and checks. For a PR stack, assess each change against its actual base and the combined effects against the intended destination. Averaging individual ratings can hide interactions.
- **After integration.** Compare a bounded range with an earlier baseline when investigating cumulative drift. Several reasonable changes can introduce competing sources of truth or make verification steadily harder. Show how a representative task changed. Distinguish observed additional work from an unmeasured prediction about speed.

Reuse valid evidence across these moments without requiring a separate assessment at each stage. Change Review can supply evidence about defects, Reconciliation about divergence, and [Codebase Review](../skills/work-mode/playbooks/codebase-review.md) about accumulated structural costs. Adversarial review remains a separate deferred design. None automatically invokes another.

An assessment alone is read-only. Distinguish facts, inferred effects, missing evidence, and a practical mitigation or next check. A failed assessment leaves uncertainty. Green checks, a clean review, a risk estimate, and authorization to integrate are separate judgments. No result grants permission to repair, publish, push, merge, deploy, monitor, or change repository protections.

## How to evaluate a future design

If implementation is later authorized, compare recommendations on historical or controlled cases with the user's preferred timing and independent technical judgments. Test whether the explanation changes a decision usefully. Include these cases:

- **AC-01 — Evidence.** Explain reach, complexity, and potential damage for the inspected scope. Separate observed behavior, inferred consequences, and gaps.
- **AC-02 — Distinct signals.** A correct, fully tested change can still deserve consultation. A consequential change need not contain a defect or require renewed approval.
- **AC-03 — Counterexamples.** Catch a small concurrency change, an indirect consumer, and a hard-to-reverse format change. Avoid escalating a broad mechanical edit solely because of size.
- **AC-04 — Incomplete evidence.** Identify the impact of missing business context, inaccessible consumers, or failed checks. Resolve discoverable facts without asking the user to do so.
- **AC-05 — Composition and freshness.** Detect an interaction across a stack or series of commits. Reassess only conclusions affected by changed behavior, base, dependencies, or assumptions.
- **AC-06 — Authority.** Respect requested review and actual permissions. No automatic mutation, additional gate, or review pipeline follows an assessment.
- **AC-07 — Timely attention.** Compare an unsettled storage choice with the same choice already approved. Consult before data accumulates in the first case. In the second, proceed within scope and surface material consequences without asking again.
- **AC-08 — Cumulative impact.** Show how a series of local changes spreads one rule across multiple owners and increases the work needed for the next change. Recognize intentional independent policies as a counterexample.

Track missed commitments, unnecessary interruptions, late warnings, and repeated questions about settled choices. Separate failures to gather evidence from failures to interpret it or choose the right response. A severity label alone cannot establish usefulness.

## Where to resume

Start with a few past decisions from one project. For each, reconstruct what was knowable at the time, when a different choice was still affordable, and whether Urban would have wanted an interruption, a handoff note, or neither. Compare the recommendations before deciding how to implement them.

Open questions include where the assessment belongs, which project records carry preferences and criticality, how to handle unknowns or disagreement, and whether an independent perspective improves judgment enough to justify its cost. Model choice, reviewer count, scoring, thresholds, automation, and any effect on merge eligibility remain undecided. Recover current authorization before implementing anything.

## Sources and their role

Sources were inspected on 2026-12-04 and may change. They are research, not activated skills or required external dependencies.

- [Should This Merge? — Itamar Friedman, Qodo](https://www.youtube.com/watch?v=u97zh6Rx8to), with [English captions reproduced by AINotes](https://ainotes.us/summary/should-this-merge-itamar-friedman-qodo). The captions distinguish findings from risk, discuss the three dimensions, explanations, iterative mitigation, work-package assessment and independent scoring. YouTube's direct caption endpoint returned empty; the mirrored caption transcript was read. The talk does not provide a reproducible scoring formula or calibration evidence.
- [Lauren's Blast Radius](https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md) investigates indirect breakage, likelihood/cost and the safety facts requiring executable proof. It does not supply the same three-axis scoring model.
- [Lauren's Shipping](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/shipping.md) supplies a related precedent for independent verification and evidence that covers the current patch. Its merge workflow and tool dependencies are not adopted here.
- [Theo's review loop](https://github.com/t3dotgg/tstack/blob/main/skills/sol-loop/SKILL.md) and [Council](https://github.com/t3dotgg/tstack/blob/main/skills/council/SKILL.md) focus on defect review, severity and general review scores. Those are related inputs, distinct from this proposed risk assessment.
