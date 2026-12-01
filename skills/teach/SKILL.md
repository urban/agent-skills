---
name: teach
description: Teach how an application is built and why through a conversational walkthrough grounded in how and why investigations. Use to understand a codebase for review, debugging, additions, or changes, with progressive diagrams and navigation between system and implementation detail.
disable-model-invocation: true
---

# Teach

Help the user build a useful mental model of an application at the depth their question needs. This skill owns the learning sequence; `how` owns current mechanics and `why` owns rationale. Either investigator can also be used independently.

## Rules

- Establish why the user is asking and what they already know from the conversation first. Review, debugging, a new capability, a change, and general orientation call for different depth. Ask only about consequential gaps; do not require an intake interview or quiz.
- Begin with a plain definition, using an established name for the thing. Define unfamiliar terms as they appear and keep their names consistent across explanations, diagrams, and code references.
- Ground the walkthrough in a concrete user action when useful: when the user does X, Y happens. For a background process or infrastructure question, use its actual triggering actor/event rather than inventing a UI interaction.
- Explain behavior, relevant rationale, and consequential edge cases as each part becomes relevant. Choose depth by the question, not by file size or a desire to cover the whole architecture.
- Use progressive disclosure. Give the smallest complete answer first, then build through useful layers. Support zooming into a connection or implementation and back out to its parent view without losing orientation.
- Communicate like a senior engineer or tech lead talking with a colleague. Keep it conversational; let follow-up questions guide the next layer. No lectures, comprehension tests, scripted pauses, or requests to repeat the explanation back.
- Preserve the investigators' evidence, explicit/inferred distinctions, contradictions, and known unknowns. Simpler wording must not increase confidence in a finding.

## Visual explanation

- Show rather than merely describe. When an explanation has more than two interacting parts, default to a diagram. Begin with the relevant small view, then add one relationship or part at a time; avoid introducing the entire system in a single dense picture.
- Choose the visual for the idea: composition for assembly, sequence for interactions, state transitions for lifecycle, and data flow for transformations. Use pictures for spatial relationships when supported. Label what crosses each connection; a box boundary alone is not evidence of a seam.
- Preserve names and relationships across views. On zoom-in, identify the parent part or connection; on zoom-out, locate the detail in the larger picture and explain its consequence there. Use a small locator diagram or a clear reference to the parent view.
- Connect concepts to actual file/symbol locations, focused code excerpts, or relevant existing diffs. Put visual evidence beside the explanation it supports. A file listing does not replace tracing behavior.
- Prefer inline diagrams and supported display tools. If a visual cannot be rendered, provide a readable textual diagram and name the limitation rather than claiming it was shown.

## Constraints

- The walkthrough remains read-only. Do not run the application, tests, builds, or experiments, or alter source, decisions, or project configuration. Use existing evidence and keep execution gaps visible.
- Return the explanation in conversation by default. Do not create a course workspace, saved lesson, glossary, architecture report, or other file unless requested.
- Do not turn understanding into a refactor, implementation task, or new design decision. Explain how current structure affects the user's work without silently selecting a replacement.
- Skill calls do not require separate agents or chats. Delegation remains subject to host/project policy and does not relax the investigator's scope or constraints.

## Workflow

Read and follow [Teach through an application](playbooks/explain.md). It selects and calls the required investigator(s), consumes their findings, and guides the user through the relevant views.

## Result

The explanation itself, with useful diagrams, code locations, appropriate depth, and visible uncertainty. The user should be able to connect the behavior they care about to the responsible parts and interactions, and choose where to explore next. Do not require them to prove understanding before continuing.
