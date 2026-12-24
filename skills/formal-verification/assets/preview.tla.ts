let latest = 0
let visible = 0
let pendingA = false
let pendingB = false

export function openNext() {
  if (latest < 2) {
    latest += 1
    visible = 0
    if (latest === 1) pendingA = true
    else pendingB = true
  }
}

export function finishA() {
  if (pendingA) {
    pendingA = false
    if (latest === 1) visible = 1
  }
}

export function finishB() {
  if (pendingB) {
    pendingB = false
    visible = 2
  }
}

export const onlyCurrent = () => visible === 0 || visible === latest
export const currentDelivered = () =>
  (latest !== 1 || pendingA || visible === 1) &&
  (latest !== 2 || pendingB || visible === 2)
