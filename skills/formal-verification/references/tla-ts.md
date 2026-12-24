# TLA-TS for TypeScript projects

Use the project's pinned [TLA-TS](https://github.com/aidenybai/tla-ts) package and command. The npm package and CLI are both `tla`. Check the installed version, declarations and output against the relevant [upstream documentation](https://tla-ts.com/docs). If absent, use an authorized isolated tool installation or an existing equivalent. Keep tool dependencies out of the runtime.

## Choose the boundary

Check supported TypeScript directly when its state, inputs and scheduling match the question. Otherwise isolate a finite `<name>.tla.ts` model or use a TLA+ module with its matching configuration. Keep observable state and effect boundaries. Represent starting work, committing externally, receiving a reply, timing out and interrupting a local fiber as distinct steps when they can occur independently. A model of command emission stops short of Effect runtime, transport or persistence guarantees.

Inspect the actual translation. Check the state variables, action guards, input domains, temporal properties, constraints, deadlock setting and any skipped behavior. With `tla@0.0.24` the example below uses mutable top-level bindings for state, exported update functions for actions and exported Boolean predicates for invariants. Check the inferred roles instead of assuming every export became a check.

## Two overlapping previews

Run the [preview model](../assets/preview.tla.ts) from a scratch directory with a local `tla` dependency. Copy the file there as `preview.tla.ts`. These commands use the package's binary and public compiler API.

```sh
node_modules/.bin/tla preview.tla.ts -noTE
node --input-type=module <<'JS'
import { readFileSync } from "node:fs"
import { compile } from "tla"
const fileName = "preview.tla.ts"
const { config } = await compile({ fileName, source: readFileSync(fileName, "utf8") })
console.log(config)
JS
```

A user opens A and may then open B. Each can deliver once in either feasible order. The preview clears on selection. Only the current response may be visible (`onlyCurrent`), and once delivered it must be visible (`currentDelivered`). The second rule catches an implementation that drops every reply. Neither requires a reply to arrive. The example omits errors, cancellation, duplicate delivery and further selections.

With version 0.0.24 the search completed with seven distinct states and both invariants enabled. The generated configuration included `CHECK_DEADLOCK FALSE`. No deadlock claim follows. Check required exits or enabled actions explicitly if that matters.

In separate scratch copies, remove the identity guard in `finishA`, then try leaving `visible` at zero in `finishB`. Confirm the first variant fails after opening A, opening B and receiving A. The second fails when B arrives. Rerun the original. Carry those orderings into production checks and vary identities, data and additional requests there.

## Check progress separately

To ask whether opening B guarantees eventually seeing B, add this to a fresh copy.

```ts
function shownB() {
  return visible === 2
}

/** @leadsTo shownB */
export const openedB = () => latest === 2
```

The checker can leave B pending forever. The trace ends in stuttering, where state stops changing. Marking `finishB` with `/** @fair */` would assume a continuously enabled delivery eventually occurs. A network can hang. For that environment, model a real recovery mechanism such as timeout and retry, and check the intended progress promise with its actual scheduling assumptions. Keep the unconditional failure visible.
