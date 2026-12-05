// Small maths shared by the animations: easing, ranges and repeatable "random" numbers.

/** True when the visitor asked their system for less motion. Every effect checks it. */
export const reduce =
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** The same "random" number for the same input, so a pattern looks identical on every visit. */
export const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return v - Math.floor(v)
}

export const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

/** How far t is through the window from a to b, from 0 to 1. */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a))

/** Ease in and out (cubic). */
export const io = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2)

/** Ease out (cubic). */
export const out = (v: number) => 1 - Math.pow(1 - v, 3)

const lat = (x: number, y: number) => rnd(x * 57 + y * 131 + 7)

/** Smooth value noise: soft, cloudy variation used to break the red into bits. */
export const noise = (x: number, y: number) => {
  const i = Math.floor(x)
  const j = Math.floor(y)
  let u = x - i
  let v = y - j
  u = u * u * (3 - 2 * u)
  v = v * v * (3 - 2 * v)
  const a = lat(i, j)
  const b = lat(i + 1, j)
  const c = lat(i, j + 1)
  const d = lat(i + 1, j + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

export const RED = '#ca0606'
export const PAPER = '#faf8f4'
