# Define an executable specification

## Entry conditions

Use when creating or revising a product/feature spec or PRD that will guide execution. Recover the request, settled decisions, relevant project evidence, intended execution scope, and destination. Reuse existing designs and findings. Specification is optional for already executable work.

## Procedure

1. **Recover the contract.** Read the existing spec, applicable decisions, and enough code or configuration to ground consequential claims. Identify what is settled, what changes, and whether the request concerns a whole product or an executable slice. Keep authoring instructions and human workflow separate from product requirements.
2. **Draft proportionately.** Cover outcome/scope, behavior, constraints/decisions, acceptance, delivery conditions, and open decisions. Choose headings and metadata to suit the project; no fixed template or document pack is required. Include normal behavior, important failures and recovery, and only technical detail that removes meaningful ambiguity. For consequential stateful behavior, name what must stay true and which sequences must not happen. Follow the requested destination or project convention; otherwise use local Markdown under `specs/`.
3. **Resolve related decisions together.** Batch unresolved commitments with recommendations, meaningful alternatives/tradeoffs, and their execution impact. Preserve the user's answers and update dependent choices. Leave routine implementation choices to the executor. Mark missing high-impact commitments `TODO: Confirm`, identifying which scope they block.
4. **Close consequential evidence gaps.** Reuse adequate evidence first. When needed, name the uncertainty, affected commitments, and least costly credible [research](research.md) or [bounded experiment](prototyping.md). Use covered authorization and obtain any genuinely additional authorization before that work. Incorporate sources, conditions, limitations, and decision implications; findings inform proposals without accepting them. Block only dependent work.
   When reachable states or competing event orders could invalidate a commitment, examine the guarded transitions and existing statechart checks first. For unresolved risks or explicitly requested verification, read [Formal Verification](../../formal-verification/SKILL.md) in full and follow it with only the necessary resources. Use [call and return](../references/skill-routing.md#call-and-return-within-a-playbook) to check the disputed promise against the proposed flow before declaring it ready. Carry counterexamples into the affected product decisions and acceptance cases, with assumptions and unchecked claims visible.
5. **Make acceptance and delivery observable.** Give acceptance criteria stable identifiers covering outcomes, important failures, and constraints. State what would establish each meaningful claim. Reuse evidence where it applies; criteria do not each need a separate test. Do not prescribe test architecture or suite size. Link consequential rationale through the [project's decision records](../references/context-and-handoff.md#preserve-rationale-where-it-belongs). Include applicable compatibility, migration, access/configuration, rollout, rollback, or operational obligations without inventing owners.
6. **Review, preserve, and hand off.** Update the owning document and verify content and links. Establish whether the defined scope is approved, its consequential unknowns resolved, acceptance actionable, and dependencies understood; reuse existing approval that still covers it. Distinguish executor discretion from missing requirements. Report scope, actual approval/readiness, spec/evidence locations, acceptance IDs, established verification approach, delivery conditions, and remaining decisions.

## Completion criteria

The saved spec supports execution without reconstructing the conversation, with accepted commitments distinguishable from proposals. Report a useful draft and precise blockers when the selected scope remains unresolved. A ready slice does not make the whole product ready; document checks do not establish approval, implementation, or delivery.

## Optional validation

For ATX Markdown specs using `AC-01`-style identifiers, run `python3 scripts/validate-spec.py <spec-file>` from the Work Mode directory. It checks document structure, acceptance IDs/references, inline local links, and drafting placeholders without enforcing headings or order. Add `--check-blockers` to report unresolved markers; their effect on the selected scope still requires judgment. Use project checks for other formats. The checker's tests are `python3 scripts/test_validate_spec.py`.

## Conditional transitions

- An unsettled design direction may use [brainstorming](brainstorming.md); reuse prior design decisions and evidence.
- Continue with [planning](planning.md), [task creation](create-tasks.md), or [execution](execute.md) when already authorized. Specification-only work ends with its actual readiness and proposed next action.
