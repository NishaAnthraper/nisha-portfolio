// Small arcade notes made with oscillators, played as the footer's stars link to the pointer.
// Browsers play nothing before the visitor's first press or key, and nothing plays with reduced motion.
import { reduce } from '../lib/motion'

export const NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]

type Ctor = typeof AudioContext
const AC: Ctor | undefined =
  typeof window === 'undefined'
    ? undefined
    : window.AudioContext ?? (window as unknown as { webkitAudioContext?: Ctor }).webkitAudioContext

let ctx: AudioContext | null = null
let primed = false

function unlock() {
  if (reduce || !AC) return
  try {
    if (!ctx) ctx = new AC()
    if (ctx.state !== 'running') void ctx.resume()
    if (!primed) {
      // a silent one-sample sound "unlocks" audio on iOS
      primed = true
      const b = ctx.createBufferSource()
      b.buffer = ctx.createBuffer(1, 1, 22050)
      b.connect(ctx.destination)
      b.start(0)
    }
  } catch {
    ctx = null
  }
}

function ready() {
  if (reduce) return null
  if (!ctx || ctx.state !== 'running') unlock()
  return ctx && ctx.state === 'running' ? ctx : null
}

/** Plays one square-wave note. 'ding' bends up a third, like an arcade coin. */
export function note(kind: 'ding' | 'hop' | 'short' | 'long', f: number, gain: number) {
  const c = ready()
  if (!c) return
  const t = c.currentTime
  const o = c.createOscillator()
  const v = c.createGain()
  const lp = c.createBiquadFilter()
  o.type = 'square'
  lp.type = 'lowpass'
  lp.frequency.value = 3200
  v.gain.setValueAtTime(0, t)
  v.gain.linearRampToValueAtTime(gain, t + 0.003)
  let end = 0.3
  if (kind === 'ding') {
    o.frequency.setValueAtTime(f, t)
    o.frequency.setValueAtTime(f * 1.26, t + 0.055)
    v.gain.setValueAtTime(gain, t + 0.055)
    v.gain.setTargetAtTime(0, t + 0.055, 0.13)
    end = 0.7
  } else if (kind === 'hop') {
    o.frequency.setValueAtTime(f * 0.7, t)
    o.frequency.setTargetAtTime(f, t, 0.03)
    v.gain.setTargetAtTime(0, t + 0.003, 0.05)
  } else {
    o.frequency.setValueAtTime(f, t)
    v.gain.setTargetAtTime(0, t + 0.003, kind === 'long' ? 0.14 : 0.06)
    end = kind === 'long' ? 0.7 : 0.35
  }
  o.connect(lp)
  lp.connect(v)
  v.connect(c.destination)
  o.start(t)
  o.stop(t + end)
}

if (typeof window !== 'undefined') {
  for (const e of ['pointerdown', 'pointerup', 'mousedown', 'click', 'keydown', 'touchstart', 'touchend']) {
    addEventListener(e, unlock, { passive: true })
  }
}
