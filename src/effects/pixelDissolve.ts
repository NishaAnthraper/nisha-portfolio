// Pixel dissolve: near the pointer, the letters of a title break into 4px pixels.
// A canvas laid over the title covers only the cells near the pointer; the title itself never changes.
// Call startPixelDissolve() once; call resetPixelDissolve() whenever the page's titles change.
import { reduce, rnd, PAPER, RED } from '../lib/motion'

const G = 4 // pixel size
const PAD = 12 // room around the title for stray pixels

type Target = { el: HTMLElement; R: number; near: number }
type Effect = {
  view: HTMLCanvasElement
  left: number
  top: number
  at: [number, number, number, number]
  frame: (now: number, dt: number, p: { x: number; y: number } | null) => boolean
}

/** Which elements dissolve, with their brush radius and how close the pointer must come. */
const targets = (): Target[] => [
  ...[...document.querySelectorAll<HTMLElement>('[data-bits], .case-hero h1')].map((el) => ({ el, R: 84, near: 84 })),
  ...[...document.querySelectorAll<HTMLElement>('.case-row .title')].map((el) => ({ el, R: 56, near: 20 })),
]

function build(el: HTMLElement, R: number): Effect {
  const cs = getComputedStyle(el)
  const INK = cs.color
  const s = Math.min(devicePixelRatio || 1, 2)
  const box = el.getBoundingClientRect()
  const W = Math.ceil(box.width) + PAD * 2
  const H = Math.ceil(box.height) + PAD * 2
  const left = Math.round(box.left + scrollX) - PAD
  const top = Math.round(box.top + scrollY) - PAD
  const dx = left - scrollX
  const dy = top - scrollY
  const cols = Math.ceil(W / G)
  const rows = Math.ceil(H / G)

  const view = document.createElement('canvas')
  const g = view.getContext('2d')!
  view.className = 'bits'
  view.setAttribute('aria-hidden', 'true')
  view.width = W * s
  view.height = H * s
  view.style.cssText = `width:${W}px;height:${H}px;left:${left}px;top:${top}px`
  document.body.appendChild(view)

  // Paint the title's words into a hidden canvas to learn which cells hold ink.
  const probe = document.createElement('canvas')
  probe.width = W
  probe.height = H
  const pc = probe.getContext('2d', { willReadFrequently: true })!
  pc.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
  pc.textBaseline = 'alphabetic'
  if ('letterSpacing' in pc && cs.letterSpacing !== 'normal') pc.letterSpacing = cs.letterSpacing // or long words drift
  if ('fontKerning' in pc) pc.fontKerning = 'normal'
  const range = document.createRange()
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)

  // Where the baseline really is: a zero-size marker on the first line sits on it.
  let up = pc.measureText('Hx').fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8
  {
    const first = walk.nextNode() as Text | null
    const m0 = first && /\S+/.exec(first.textContent ?? '')
    if (first && m0) {
      const mk = document.createElement('span')
      mk.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
      first.parentNode!.insertBefore(mk, first)
      range.setStart(first, m0.index)
      range.setEnd(first, m0.index + m0[0].length)
      const wr = range.getClientRects()[0]
      const base = mk.getBoundingClientRect().bottom
      mk.remove()
      if (wr) up = base - wr.top
    }
    walk.currentNode = el
  }
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const re = /\S+/g
    const text = n.textContent ?? ''
    let m: RegExpExecArray | null
    while ((m = re.exec(text))) {
      range.setStart(n, m.index)
      range.setEnd(n, m.index + m[0].length)
      const r = range.getClientRects()[0]
      if (r) pc.fillText(m[0], r.left - dx, r.top - dy + up)
    }
  }

  // How much ink each 4px cell holds, from 0 to 1.
  const px = pc.getImageData(0, 0, W, H).data
  const cov = new Float32Array(cols * rows)
  for (let cy = 0; cy < rows; cy++)
    for (let cx = 0; cx < cols; cx++) {
      let sum = 0
      let cnt = 0
      for (let y = cy * G; y < Math.min(H, cy * G + G); y++)
        for (let x = cx * G; x < Math.min(W, cx * G + G); x++) {
          sum += px[(y * W + x) * 4 + 3]
          cnt++
        }
      cov[cy * cols + cx] = cnt ? sum / cnt / 255 : 0
    }
  const near = (cx: number, cy: number) => {
    for (let b = -2; b <= 2; b++)
      for (let a = -2; a <= 2; a++) {
        const x = cx + a
        const y = cy + b
        if (x >= 0 && y >= 0 && x < cols && y < rows && cov[y * cols + x] > 0.5) return true
      }
    return false
  }
  const heat = new Float32Array(cols * rows)

  return {
    view,
    left,
    top,
    at: [box.left + scrollX, box.top + scrollY, box.width, box.height],
    frame(now, dt, p) {
      // heat fades over about 0.4s; the pointer heats the cells around it
      const keep = Math.exp(-dt / 380)
      let hot = false
      for (let i = 0; i < heat.length; i++) {
        heat[i] *= keep
        if (heat[i] >= 0.04) hot = true
      }
      if (p) {
        const x0 = Math.max(0, Math.floor((p.x - R) / G))
        const x1 = Math.min(cols - 1, Math.ceil((p.x + R) / G))
        const y0 = Math.max(0, Math.floor((p.y - R) / G))
        const y1 = Math.min(rows - 1, Math.ceil((p.y + R) / G))
        for (let cy = y0; cy <= y1; cy++)
          for (let cx = x0; cx <= x1; cx++) {
            const d = Math.hypot(cx * G + G / 2 - p.x, cy * G + G / 2 - p.y) / R
            if (d >= 1) continue
            let v = 1 - d
            v = v * v * (3 - 2 * v)
            const i = cy * cols + cx
            if (v > heat[i]) {
              heat[i] = v
              hot = true
            }
          }
      }
      g.setTransform(s, 0, 0, s, 0, 0)
      g.clearRect(0, 0, W, H)
      const tick = Math.floor(now / 110)
      for (let cy = 0; cy < rows; cy++)
        for (let cx = 0; cx < cols; cx++) {
          const i = cy * cols + cx
          const h = heat[i]
          if (h < 0.04) continue
          const q = Math.ceil(h * 5) / 5
          const c = cov[i]
          const x = cx * G
          const y = cy * G
          if (c < 0.06) {
            // empty cell: an occasional stray pixel near the letters
            if (rnd(i * 3 + tick * 17) < 0.012 * q && near(cx, cy)) {
              g.fillStyle = INK
              g.fillRect(x + 1, y + 1, 1.5, 1.5)
            }
            continue
          }
          g.fillStyle = PAPER
          g.fillRect(x, y, G, G)
          if (rnd(i * 7 + tick * 13) < 0.1 * q) continue
          const side = Math.max(1, G * (0.38 + 0.62 * Math.sqrt(c)) * (1 - 0.4 * q))
          g.fillStyle = q > 0.75 && rnd(i * 11 + Math.floor(now / 330) * 5) < 0.09 ? RED : INK
          g.fillRect(x + (G - side) / 2, y + (G - side) / 2, side, side)
        }
      return hot
    },
  }
}

let list: Target[] | null = null
let raf = 0
let then: number | null = null
let ptr: { t: Target; x: number; y: number } | null = null
const live = new Map<Target, Effect>()

const moved = (fx: Effect, el: HTMLElement) => {
  const r = el.getBoundingClientRect()
  const a = fx.at
  return (
    Math.abs(r.left + scrollX - a[0]) > 0.5 ||
    Math.abs(r.top + scrollY - a[1]) > 0.5 ||
    Math.abs(r.width - a[2]) > 0.5 ||
    Math.abs(r.height - a[3]) > 0.5
  )
}

function loop(now: number) {
  const dt = then === null ? 16 : Math.max(0, Math.min(100, now - then))
  then = now
  live.forEach((fx, t) => {
    if (!t.el.isConnected) {
      fx.view.remove()
      live.delete(t)
    } else if (moved(fx, t.el)) {
      fx.view.remove()
      live.set(t, build(t.el, t.R))
    }
  })
  live.forEach((fx, t) => {
    const p = ptr && ptr.t === t ? { x: ptr.x - fx.left, y: ptr.y - fx.top } : null
    if (!fx.frame(now, dt, p)) {
      fx.view.remove()
      live.delete(t)
    }
  })
  if (!live.size) {
    raf = 0
    then = null
    return
  }
  raf = requestAnimationFrame(loop)
}

/** Clears every running dissolve and forgets the titles, so the next move finds the new ones. */
export function resetPixelDissolve() {
  cancelAnimationFrame(raf)
  raf = 0
  then = null
  live.forEach((fx) => fx.view.remove())
  live.clear()
  list = null
  ptr = null
}

let started = false
export function startPixelDissolve() {
  if (started || reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
  started = true
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || document.documentElement.hasAttribute('data-intro')) return
      if (!list) list = targets()
      ptr = null
      for (const t of list) {
        if (!t.el.isConnected || !t.el.offsetParent) continue
        const r = t.el.getBoundingClientRect()
        if (e.clientX < r.left - t.near || e.clientX > r.right + t.near || e.clientY < r.top - t.near || e.clientY > r.bottom + t.near) continue
        if (!live.has(t)) live.set(t, build(t.el, t.R))
        ptr = { t, x: e.pageX, y: e.pageY }
        break
      }
      if (live.size && !raf) raf = requestAnimationFrame(loop)
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', () => {
    ptr = null
  })
  addEventListener('resize', resetPixelDissolve)
}
