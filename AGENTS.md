# Skill authoring instructions

This repository is a library of skills that follow the [Agent Skills spec](https://agentskills.io/home). These instructions govern agents creating and editing the library.

## Rules

- Give each skill one coherent responsibility and a `SKILL.md` entrypoint. Match the frontmatter `name` to its folder and describe its capability and selection conditions precisely.
- Keep scope, essential guidance, and conditional resource links in `SKILL.md`. Use `playbooks/` for task procedures, `principles/` for local judgment, `references/` or `topics/` for supporting detail, `scripts/` for executable helpers, and `assets/` for output templates. Create only directories the skill needs.
- Separate `Rules` from `Constraints`. Use `Gotchas` for consequential failure patterns. Knowledge skills teach decisions without inventing workflows or deliverables.
- Keep workflow-wide invariants in the owning entrypoint and task-specific sequencing in its playbooks. Give each contract one owner and reference it instead of maintaining competing copies.
- Keep guidance local until the same consequential judgment has demonstrated use across capabilities and deserves a stable name. Promote that judgment to a `principle-<name>` skill; retain domain-specific examples and exceptions with their owner.
- Keep shared principle entrypoints compact enough for full reading. Retain essential judgments and limits there; move supporting detail to conditional resources.
- Prefer architecture, types, lint, tests, or scripts when they can prevent a recurring mistake. Behavioral checks must test useful outcomes rather than prescribed wording.
- Keep the README concise and human-facing. Human documentation explains the library independently of these agent instructions; neither refers readers to the other as its authority.

## Explicit activation

Every skill in this pack requires deliberate activation by the user or an explicit call from another skill. Keep both host settings consistent:

- `SKILL.md` frontmatter contains `disable-model-invocation: true`.
- `agents/openai.yaml` contains `policy.allow_implicit_invocation: false`.

Preserve unrelated metadata. Descriptions explain when a caller should select a skill; they do not enable automatic activation. A skill can be used directly without Work Mode. Hosts that ignore invocation metadata still need explicit instructions to read the selected files.

## Composition and relative paths

- Treat the skills as one installed pack with sibling skill folders. Use relative Markdown links for internal resources and cross-skill calls, resolved from the file containing the link. Do not hard-code absolute or home-directory skill paths.
- At each call, state when the other skill is needed and explicitly instruct the agent to read its complete `SKILL.md`, follow its guidance, and read only the supporting resources required for that assignment. Naming or linking a skill does not load it.
- Put specialist call-and-return steps where the expertise is needed in the calling playbook. Supply the goal, current state, settled decisions and rationale, authorization, relevant sources, concrete question, and expected result. The caller consumes the result and resumes ownership of the original outcome.
- A playbook states its entry conditions, required inputs/reading, ordered steps and branches, completion evidence, result, and stopping conditions where partial failure matters. Focused work does not imply a mandatory lifecycle pipeline.
- Distinguish required dependencies from optional companions. For external skills outside the pack, use an available project/host reference with a stated relative base. If unavailable, report the missing guidance and its effect; do not invent a sibling path or its contents. Block only work that actually requires it.
- When delegating, pass the installed pack's location relative to the worker's working directory and the selected entrypoint/resource paths relative to that pack. Explicitly instruct the worker to read and follow them. Keep these paths relative in the brief; folder placement, names, and parent context do not propagate instructions.

## Constraints

- Do not load every playbook, principle, or reference by default. Select by the current decision, while honoring an explicitly selected procedure's broader reading requirements.
- Do not promote project facts, temporary incidents, or personal preferences into universal principles.
- Do not turn skill composition into a mandatory separate agent, chat, handoff file, or universal result schema. Delegation remains subject to host/project policy.
- Routing does not expand authorization. Preserve settled user choices and actual approval state; specialist success, passing checks, and silence grant no new authority.

## Gotchas

- An explicit-only skill can be absent from the model's catalog. Follow its relative pack link rather than declaring it missing because discovery hides it.
- Relative paths without a base can resolve against the consuming project by mistake. State the base in delegate briefs; Markdown links use their containing file as the base.
- Copying individual folders can break sibling references. Preserve the pack's sibling layout when installing or relocating it.
- A specialist's completed assignment can leave integration and verification unfinished. The caller checks the result against the original completion conditions and continues covered work.

## Validation

- Use TypeScript and Node.js for project tooling; do not add Python scripts.
- Run `pnpm run check-frontmatter` after changing skills or their metadata. It checks YAML, names, and explicit-only policies in skill frontmatter and host configuration.
- Run `pnpm run check-markdown-links` after changing Markdown files. It checks portable local links and local heading fragments across the library and documentation.
- When a checker changes, run `pnpm run typecheck` and its focused tests (`pnpm run test:frontmatter` or `pnpm run test:markdown-links`).
- Run affected executable helpers and their focused tests when their behavior changes.

### Evaluating changes to agent behavior

For a new playbook or a material change to guidance, identify the decision or action that should change, a failure an observer could detect, and a legitimate case that should remain unaffected. Choose the smallest representative assignment that could expose the difference.

- Exercise the skill through the entrypoint a user would select. When testing routing, give the agent the task without naming the downstream step or revealing the expected answer.
- Judge the actual actions, resulting work and evidence recoverable from ordinary execution. For example, to check whether an agent preserves a decision, try to recover its reason from the commit and session. Allow different wording.
- State what ran, what happened and what remains unverified in the existing response or change record. Distinguish an author walkthrough from an observed run. A link check can establish reachability, and a file read can establish access. Neither establishes that the agent followed the guidance.

Scale the exercise to the risk. Reuse relevant runs when available. If execution is unavailable or outside the authorization, report the gap and the closest useful evidence. This requires no new report, separate agent or permanent test harness.
