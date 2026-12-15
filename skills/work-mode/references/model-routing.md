# Choose a model and reasoning effort for delegated work

Apply this only to permitted delegation. Keep a quick check with the current agent when a handoff would cost more than it saves. Selecting a skill determines the method. Choose the model for the actual decision the worker must make.

## Set the budget

Use **Balanced** by default. Carry the user's budget across the run, applying narrower instructions where given. For example, “Economy overall, Thorough for review” changes only the review column choice. Honor explicit model and effort choices over presets and keep hard spending, time and review limits intact. Presets express preferences and cannot guarantee token or subscription usage.

Use the following Codex starting points where supported. Luna means `gpt-6-luna`, Sol `gpt-6.2-sol`, Astra `gpt-6.3-astra` and Terra `gpt-6.1-terra`.

| Work required | Economy | Balanced | Thorough |
| --- | --- | --- | --- |
| Locate files or documentation, repeat a mechanical edit, run known checks | Luna high | Luna high | Sol medium |
| Dispatch already classified assignments or track progress | Sol low | Sol low | Sol medium |
| Implement a settled design, trace a known path, coordinate dependencies or integrate routine changes | Sol low | Sol medium | Sol high |
| Diagnose a nontrivial failure, judge test coverage or independently review ordinary changes | Sol medium | Sol high | Astra high |
| Reconcile conflicting sources, design across boundaries or review high-consequence behavior | Sol high | Astra high | Astra xhigh |
| Inspect a running UI or compare screenshots | Terra low | Terra medium | Terra high |

Use the brief's ambiguity, scope, tradeoffs, cost of error and available proof to choose a row. A rename with a complete compiler check can stay mechanical. If names are also persisted across versions, assign compatibility analysis before proceeding. When a consequential mistake would be hard to detect or undo, start with deeper reasoning even on a small diff. Reserve Astra xhigh for especially demanding work and leave higher levels to explicit requests.

## Separate assessment from dispatch

Reuse a classification from planning while its assumptions hold. Apply obvious rows directly. When a batch contains mixed or uncertain work, a wrong choice would cause substantial rework, or the user requests separate assessment, use one permitted read-only advisor for the batch. This costs a handoff but keeps the dispatcher from having to resolve difficult classifications itself.

- Start the advisor directly on Sol medium under the same user and host constraints. Never invoke another advisor to select it. If optional advice is unavailable, use the table directly.
- Supply the [assignment brief](coordination.md#assign-a-bounded-result), this reference, budgets, available options and relevant evidence. Ask for a model and effort per assignment, the uncertainty driving each choice and what would merit reassessment. Forbid edits, delegation and acceptance decisions.
- The dispatcher checks recommendations against constraints and issues the assignments. Send substantive disputes about results to the appropriate specialist or independent reviewer. The coordinator still checks returned evidence against acceptance criteria and owns integration. Advice cannot resolve a blocking review finding.

## Apply and reassess

1. Check host and project rules first, including whether overrides need explicit user direction. Consult the current subagent catalog, supported efforts and any fixed agent settings. When permitted, pass the chosen model and effort through native spawn controls. If this needs a fresh context, supply a self-contained brief. A preset cannot switch the active parent or a running worker.
2. If an override is unsupported or rejected, use a supported effort on the same model or a suitable available equivalent within limits. Otherwise inherit host settings when adequate. Never retry a rejected combination unchanged. If a required choice or capability cannot be met, report the constraint and pause only dependent work. Distinguish requested settings from confirmed ones and disclose material fallbacks.
3. Reassess when evidence changes. Hidden dependencies, contradictory findings or repeated failures of a relevant check can justify a more capable assignment. Move from Luna high through Sol medium, Sol high, Astra high and Astra xhigh as warranted, skipping unnecessary steps. Preserve prior evidence and remaining limits across retries. Fix missing inputs, permissions or broken environments at their source.
4. Use normal session evidence to explain consequential choices. When comparing with inherited settings, look for missed defects, rework, unnecessary handoffs, elapsed time and actual usage when available. Keep a straightforward success in the comparison so a costly default has to earn its place.
