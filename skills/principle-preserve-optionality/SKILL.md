---
name: principle-preserve-optionality
description: Keep useful alternatives within reach as requirements change. Use when choosing what to share, compose, expose, or persist, especially when a local choice could become a lasting commitment for other consumers.
disable-model-invocation: true
---

# Preserve Optionality

**What might we want to change independently later, and what else would have to change with it?** Among designs that meet today's requirements, prefer the one that makes a plausible next change easier without adding disproportionate work now.

## Rules

- **Compare concrete alternatives.** Pick a credible change in direction. Consider what someone would have to understand, modify, migrate, and verify to make it. Weigh that effort against the ongoing cost of keeping the option open.
- **Keep commitments local.** Let consumers depend on the behavior they need. Keep incidental choices such as a provider's representation or one screen's layout with the owner that can replace them. Expose a detail when callers genuinely need its guarantees.
- **Give each fact or rule one authority.** Derive other representations from that source. Share the rule where consumers must agree, and let independent policies vary where they have different reasons to change.
- **Make new combinations possible through reuse.** Build defaults from supported operations so another consumer can change the arrangement while preserving the same guarantees. Keep a new combination local until others need it.
- **Commit deliberately.** A stable contract can give consumers more freedom to evolve independently. Make that commitment when its benefits justify the compatibility burden. When an experiment could settle an open question, try it locally before other consumers depend on the result.

## Constraints

- Preserve required behavior, invariants, and settled decisions. Favor a narrower design when it makes an important guarantee easier to enforce or substantially simplifies everyday work.
- Avoid speculative extension points, parallel implementations, and configuration switches for imagined consumers. A simple implementation that is easy to replace may leave more options open.

## Example

A saved search can feed both a results page and a scheduled export. Keep one definition of which records match. Let the page choose its layout and the export choose its columns. Either presentation can change independently, and a correction to matching applies to both. A general plugin system would add a contract to maintain before either consumer needs one.

## Gotchas

- Reverting a commit leaves published contracts, persisted data, and external effects behind. Consider how existing consumers and data would move to an alternative.
- Two policies that happen to agree today can diverge tomorrow. If a page and an export both limit results to 100 rows, check why. A page size and an export quota can change independently even when their values match.
