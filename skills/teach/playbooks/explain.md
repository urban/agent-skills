# Teach through an application

## Entry and inputs

Use after reading the owning `teach` entrypoint for a conversational explanation of an application or subsystem. Inputs are the question, conversation, relevant codebase/revision, available evidence, and the user's reason for learning and demonstrated familiarity. No prepared architecture document or prior investigator run is required.

## Procedure

1. **Recover purpose and familiarity.** Infer whether the user is orienting, reviewing, debugging, adding behavior, or changing something, and what the discussion shows they already know. Ask a short clarifying question only when its answer would materially change the explanation and cannot be recovered from context. Do not ask the user for facts the code can establish.
2. **Choose the useful view.** Identify the few things the user needs to understand to answer their question. Choose a concrete user journey or triggering event when it helps. For broad orientation, start with a small composition view; for a focused question, start at the relevant behavior and supply just enough surrounding context. Avoid a mandatory whole-system tour.
3. **Call the investigators needed now.** Use the selection below. At each call provide the concrete question and goal, current implementation context/revision, relevant sources and access gaps, settled decisions and rationale, actual authorization including the read-only boundary, and the findings needed for the explanation. Calls may happen in the same session. When delegation is permitted and useful, pass the installed pack location relative to the worker's working directory and entrypoint paths relative to that pack; explicitly instruct the worker to read and follow them. Do not assume parent context or folder placement loads instructions.

   | Need | Required call |
   | --- | --- |
   | How the current behavior, composition, contracts, ownership, or seams work | Read [How](../../how/SKILL.md) completely, follow its guidance, and read only supporting resources required for this assignment. Request grounded mechanics, source references, analytical diagrams where useful, and consequential unknowns. |
   | Why a structure exists, alternatives, historical constraints, or tradeoffs | Read [Why](../../why/SKILL.md) completely, follow its guidance, and read only supporting resources required for this assignment. Request recorded rationale, clearly identified inference, tradeoffs, evidence, and known unknowns. |

   Select either or both according to the question. Reuse relevant findings already available at the same revision; investigate again when the code, evidence, or question changes. Independent investigations may run concurrently when permitted; rationale that depends on unresolved mechanics waits for that finding.

4. **Consume and reconcile.** Check that findings answer the selected question and reference actual sources. Resolve contradictory mechanics and rationale where possible; retain unresolved differences and confidence limits. Ask for focused missing evidence within the read-only scope instead of redoing all investigation. The caller owns this integration; a completed specialist report is not yet the user's explanation.
5. **Explain the first useful layer.** Start with a plain definition and the direct answer. Follow the action or event through the relevant responsibilities. Apply the entrypoint's visual guidance as relationships are introduced, pairing diagrams with source locations or small excerpts. Explain why a part exists when supported, and the edge cases that change the user's understanding. An unknown should appear at the affected point, not disappear into a footnote.
6. **Navigate with the user.** Respond to follow-up questions by adding the next useful layer, zooming into a seam, flow, state transition, or implementation detail, or returning to its parent view. Keep stable names and make the connection to the larger system clear. Call an investigator again only for genuinely new or changed evidence needs. Do not dump every finding, print staging labels, or force a pause after each diagram.

## Completion and stopping

Complete the current turn when the user's question has a grounded explanation at a useful depth. Stop naturally and let their next question direct further exploration; no quiz or confirmation of mastery is required. A concise optional next zoom can help when there is a meaningful choice, but do not end every response with a menu.

If repository access, history, or rendering is limited, explain the supported portion and the effect of the gap. Preserve known unknowns and distinguish static expectations from existing runtime observations. If the user moves into implementation or future architecture design, state that change of scope and follow the appropriate authorized workflow rather than executing it under this teaching playbook.
