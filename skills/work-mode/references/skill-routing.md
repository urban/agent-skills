# Find and compose existing expertise

The skills are installed together as a pack. Resolve each Markdown link relative to the file containing it, read the selected skill's complete entrypoint, and follow its guidance and required resources. A skill hidden from the host catalog remains readable through its pack link. Inspect linked files and symlinked directories before declaring them unavailable. External skills use project/host references with a stated relative base; do not hard-code absolute or home-directory skill paths.

Routing to another skill chooses its methodology; it does not authorize all of its possible outputs, tools, or side effects. Existing user choices override generic defaults. Preserve the Work Mode contract through the specialist workflow and return to the original outcome afterward.

## Call and return within a playbook

These are instructions at the step that needs expertise, not a required agent/chat protocol. The caller retains ownership of the original outcome.

1. Read the linked specialist entrypoint in full. Supply the relevant recovered goal, current state, settled choices/rationale, authorization, source/target references, concrete question and expected result. Read only its applicable procedure/resources.
2. Follow the specialist's procedure within that assignment. Return the actual decision/approval state, source/revision/artifact references, evidence and simulations/limits, unresolved questions and next implications in proportion to the task. Reuse existing owning records; no universal schema or handoff file is required.
3. Resume the caller's playbook. Assess what the result establishes, incorporate it into the owned plan/task/change, resolve remaining dependencies and continue covered work. A blocked specialist may leave independent caller work possible. Specialist success does not expand authorization or replace overall integration/verification.

## Specialist boundaries

| Decision / requested result | Route |
| --- | --- |
| High-level information, prior art, terminology discovery, or product/approach comparisons | Read and follow [Research](../../research/SKILL.md); use the bundled [research playbook](../playbooks/research.md) to supply context and incorporate findings |
| Product/feature contract or specification | Bundled [specification playbook](../playbooks/specification.md); consume existing design and experiment findings rather than restarting discovery |
| Explicit request to work on autopilot | [Autopilot](../playbooks/autopilot.md) owns slice selection, independent review assignments, integration and continuation |
| Consequential engineering rationale, alternatives, acceptance, supersession | [Project decision records](context-and-handoff.md#preserve-rationale-where-it-belongs); keep proposed and accepted records distinct |
| UI design iteration, matched comparison, scoped feedback, UI review readiness or fidelity assessment/repair | Read and follow [Interface First](../../interface-first/SKILL.md); return its result to the calling playbook. General setup, planning, task creation and execution stay in Work Mode |
| Formal verification, event ordering or agreement between a model and code | Read [Formal Verification](../../formal-verification/SKILL.md) in full and follow it with only the resources needed for the question. Supply the promise, design or code, prior evidence and scope using [call and return](#call-and-return-within-a-playbook). Use the result and traces in the owning decision or check. A standalone assessment can end with findings |
| Codebase quality or ease of future change | Bundled [codebase-review playbook](../playbooks/codebase-review.md); Work Mode owns the review methodology |
| Lessons from actual development work | Read and follow [Retrospective](../../retrospective/SKILL.md); use the bundled [routing playbook](../playbooks/retrospective.md) to supply context and incorporate the result |
| Explicit TDD/test-first work, or a bug with an obvious cheap local regression target | Read [TDD](../../tdd/SKILL.md) in full and follow its procedure and required resources through the [execution playbook](../playbooks/execute.md). Consume its repair and evidence, then resume integration and completion |
| Defects in working changes, commits, ranges, branches or PRs | [Change Review](../playbooks/change-review.md) incorporates applicable project guidance before or after integration |
| Agreement between implementations, contracts or records | [Reconciliation](../playbooks/reconciliation.md) identifies the authority, exceptions and mismatches |
| Creating or changing a skill | Host skill-authoring guidance and applicable repository conventions |
| Reusing, extending, or introducing a variant, wrapper, component, service, adapter, or tool | Read and follow [Reuse Before Reinventing](../../principle-reuse-before-reinventing/SKILL.md) before choosing a new implementation. Keep existing configuration and supported composition among the options |

The [Work Mode entrypoint](../SKILL.md#principles) requires full reading of every shared principle entrypoint. Select other technical knowledge by the actual question: for ownership or contracts, read and follow [Architecture](../../architecture/SKILL.md); for language modeling, [TypeScript Best Practices](../../typescript-best-practices/SKILL.md); for Effect lifetime, failure, or composition, [Effect Best Practices](../../effect-best-practices/SKILL.md). Read selected entrypoints in full and only the supporting resources required for the decision. Codebase review and comprehensive retrospectives additionally require broader principle discovery and full reading of bundled instructional resources. The [incremental retrospective](../playbooks/retrospective.md#incremental-retrospective) adds no such requirement.

## Unavailable methodology

If a linked pack skill or selected external skill cannot be located or read, name the missing methodology and its effect. Do not fabricate its instructions, copy an entire workflow into this gateway, or silently claim equivalent review coverage. Use an explicitly available project equivalent when it meets the requested lens and report the substitution. Otherwise recover context and gather safe, relevant evidence that remains useful; report the dependent stage as blocked and identify the source/access needed. Ask the user only for a material choice that cannot be resolved from available context.
