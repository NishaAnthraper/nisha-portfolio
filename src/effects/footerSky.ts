// Footer: the red arrives in bits; a grid of dots, a few lit; stars blink in; one star grows,
// changes shape and opens into Taurus. Near a mouse, the four nearest stars grow and link to a
// star at the pointer, each new link with a note. Returns a function that stops everything.
import { reduce, rnd, clamp, seg, io, out, noise, PAPER, RED } from '../lib/motion'
import { STAR, CONSTELLATION, shapePath, mixShape, type Shape } from '../lib/star'
import { note, NOTES } from './sound'

const G = 4 // size of a red bit
const PITCH = 8 // spacing of the dot grid
const REACH = 230 // how far the pointer reaches to link stars

// The star's shapes; it morphs through them before it opens.
const SHAPES: Shape[] = [
  [48, 13.5, 2, -32, 6, -21],
  [48, 21.5, 1, -15, 3.5, -7.5],
  [44, 19.5, 6.5, -37, 13, -27.5],
  [48, 13.5, 2, -32, 6, -21],
]

type Field = { x: number; y: number; big: boolean; size: number; a: number; d: number; ph: number }

export function startFooterSky(fx: HTMLElement, view: HTMLCanvasElement, inner: HTMLElement, spot: HTMLElement) {
  const g = view.getContext('2d')!
  const SHAPE = new Path2D(STAR)
  const SKY = CONSTELLATION.sky
  const PATH = CONSTELLATION.path

  let W = 0, H = 0, E = 0, s = 1, cx = 0, cy = 0, deg = 10, cols = 0, rows = 0
  let th: Float32Array = new Float32Array(0)
  let field: Field[] = []
  let calm = { x0: 0, x1: 0, y0: 0, y1: 0 } // the text's area, kept clear of stars
  let ptr: { x: number; y: number } | null = null
  let linked: string[] = []
  let sang = 0

  function size() {
    const r = fx.getBoundingClientRect()
    const b = inner.getBoundingClientRect()
    const l = spot.getBoundingClientRect()
    W = Math.round(r.width)
    H = Math.round(r.height)
    E = Math.round(b.top - r.top) // where the solid red starts
    if (!W || !H) return
    s = Math.min(devicePixelRatio || 1, 2)
    view.width = Math.round(W * s)
    view.height = Math.round(H * s)
    cx = l.left - r.left + l.width / 2
    cy = l.top - r.top + l.height / 2
    deg = l.height / 17.5
    cols = Math.ceil(W / G)
    rows = Math.ceil(E / G)
    // each bit's threshold: when it turns red as the edge rises
    th = new Float32Array(cols * rows)
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++)
        th[j * cols + i] = 0.04 + 0.92 * clamp((0.5 * noise(i / 18, j / 10) + 0.2 * noise(i / 6 + 40, j / 6 + 40) + 0.3 * rnd(j * cols + i) - 0.2) / 0.6)
    const texts = [...inner.children].filter((el) => el !== spot).map((el) => el.getBoundingClientRect()).filter((q) => q.width)
    calm = {
      x0: Math.min(...texts.map((q) => q.left)) - r.left - 40,
      x1: Math.max(...texts.map((q) => q.right)) - r.left + 40,
      y0: Math.min(...texts.map((q) => q.top)) - r.top - 28,
      y1: Math.max(...texts.map((q) => q.bottom)) - r.top + 28,
    }
    field = []
    const cell = W < 600 ? 64 : 96
    const across = Math.ceil(W / cell)
    const down = Math.ceil((H - E) / cell)
    for (let j = 0; j < down; j++)
      for (let i = 0; i < across; i++) {
        const n = j * 31 + i
        const x = cell / 2 + i * cell + (rnd(n * 3 + 1) - 0.5) * cell * 0.86
        const y = E + cell / 2 + j * cell + (rnd(n * 3 + 2) - 0.5) * cell * 0.86
        if (y < E + 14 || y > H - 8 || Math.hypot(x - cx, y - cy) < l.height * 0.66 || (x > calm.x0 && x < calm.x1 && y > calm.y0 && y < calm.y1)) continue
        const big = rnd(n * 13 + 7) < 0.42
        field.push({ x, y, big, size: big ? 6 + rnd(n * 3 + 3) * 6 : 2 + Math.floor(rnd(n * 3 + 3) * 2.4), a: 0.4 + rnd(n * 7 + 5) * 0.45, d: rnd(n * 5 + 9), ph: rnd(n * 11 + 4) * 6.28 })
      }
  }

  const star = (x: number, y: number, sz: number, rot: number, alpha: number, path?: Path2D) => {
    if (sz <= 0.2 || alpha <= 0) return
    g.save()
    g.translate(x, y)
    if (rot) g.rotate(rot)
    g.scale(sz / 100, sz / 100)
    g.translate(-50, -50)
    g.globalAlpha = alpha
    g.fillStyle = PAPER
    g.fill(path ?? SHAPE)
    g.restore()
  }
  const dotted = (ax: number, ay: number, bx: number, by: number, part: number) => {
    const count = Math.max(2, Math.floor(Math.hypot(bx - ax, by - ay) / 6))
    const reach = Math.floor(count * part)
    for (let n = 1; n < reach; n++) g.fillRect(ax + ((bx - ax) * n) / count - 1, ay + ((by - ay) * n) / count - 1, 2, 2)
  }

  /** t: time since the footer came into view; ts: time since the star's spot did (-1 before). */
  function draw(t: number, ts: number) {
    if (!W || !H) return
    g.setTransform(s, 0, 0, s, 0, 0)
    g.globalAlpha = 1
    g.clearRect(0, 0, W, H)

    // the red edge rises in bits
    const p = io(seg(t, 0, 900))
    const base = (j: number) => ((j * G) / E - (1 - p)) * 1.06
    g.fillStyle = RED
    for (let j = 0; j < rows; j++) {
      const b = base(j)
      if (b <= 0) continue
      let run = -1
      for (let i = 0; i <= cols; i++) {
        const on = i < cols && th[j * cols + i] < b
        if (on && run < 0) run = i
        else if (!on && run >= 0) {
          g.fillRect(run * G, j * G, (i - run) * G, Math.min(G, E - j * G))
          run = -1
        }
      }
    }

    // a dot grid on the red, a few dots lit
    const red = (x: number, y: number) => {
      if (y >= E) return true
      const j = Math.floor(y / G)
      return th[j * cols + Math.floor(x / G)] < base(j)
    }
    const C = PITCH - G / 2
    g.fillStyle = PAPER
    g.globalAlpha = 0.2 * seg(t, 200, 800)
    for (let y = C; y < H; y += PITCH) for (let x = C; x < W; x += PITCH) if (red(x, y)) g.fillRect(x - 1, y - 1, 2, 2)
    g.globalAlpha = 0.6 * seg(t, 300, 900)
    const tick = Math.floor(t / 150)
    const lit = Math.round((W * H) / 15000)
    for (let n = 0; n < lit; n++) {
      const x = C + PITCH * Math.floor((rnd(tick * 91 + n * 3 + 1) * W) / PITCH)
      const y = C + PITCH * Math.floor((rnd(tick * 57 + n * 5 + 2) * H) / PITCH)
      if (x < W && y < H && red(x, y)) g.fillRect(x - 1.5, y - 1.5, 3, 3)
    }
    g.globalAlpha = 1

    // stars blink in; near the pointer they grow and link to it
    const at = ptr && ptr.y > E && !(ptr.x > calm.x0 && ptr.x < calm.x1 && ptr.y > calm.y0 && ptr.y < calm.y1) ? ptr : null
    const near: [number, number, number][] = []
    field.forEach((f) => {
      const born = 150 + f.d * 900
      if (t < born) return
      let a = t - born < 140 ? 1 : f.a * (Math.sin(t / 520 + f.ph) > 0 ? 1 : 0.55)
      let sz = f.size
      if (at) {
        const d = Math.hypot(f.x - at.x, f.y - at.y)
        if (d < REACH) {
          near.push([d, f.x, f.y])
          a = 1
          sz *= 1 + 0.5 * (1 - d / REACH)
        }
      }
      if (f.big) star(f.x, f.y, sz, 0, a)
      else {
        g.globalAlpha = a
        g.fillStyle = PAPER
        g.fillRect(f.x - sz / 2, f.y - sz / 2, sz, sz)
        g.globalAlpha = 1
      }
    })
    if (!at || !near.length) linked = []
    if (at && near.length) {
      near.sort((a, b) => a[0] - b[0])
      const four = near.slice(0, 4)
      const keys = four.map((n) => n[1] + ',' + n[2])
      const fresh = four.find((n) => linked.indexOf(n[1] + ',' + n[2]) < 0)
      if (fresh && performance.now() - sang > 260) {
        sang = performance.now()
        note('ding', NOTES[Math.floor(Math.random() * 6)] * 1.5, 0.16 * (0.4 + 0.6 * (1 - fresh[0] / REACH)))
      }
      linked = keys
      g.fillStyle = PAPER
      four.forEach((n) => {
        g.globalAlpha = 0.9 * (1 - n[0] / REACH)
        dotted(at.x, at.y, n[1], n[2], 1)
      })
      g.globalAlpha = 1
      star(at.x, at.y, 14, t / 900, 1)
    }

    // one star grows, changes shape twice, and opens into Taurus
    const grow = out(seg(ts, 0, 600))
    const open = io(seg(ts, 1550, 2650))
    const x = seg(ts, 550, 1550) * 2.999
    const n0 = Math.floor(x)
    const e = io(clamp((x - n0) / 0.62))
    const shape = mixShape(SHAPES[n0], SHAPES[n0 + 1], e)
    const pts = SKY.map((c) => [cx + c[0] * deg * open, cy + c[1] * deg * open, c[2]])
    if (open > 0) {
      const head = PATH.length * seg(ts, 1750, 2650)
      g.fillStyle = PAPER
      g.globalAlpha = 0.95 * seg(ts, 1750, 2150)
      for (let n = 1; n < PATH.length; n++) {
        const part = clamp(head - (n - 1))
        if (part <= 0) break
        dotted(pts[PATH[n - 1]][0], pts[PATH[n - 1]][1], pts[PATH[n]][0], pts[PATH[n]][1], io(part))
      }
      g.globalAlpha = 1
      pts.forEach((c, n) => star(c[0], c[1], c[2] * 1.1 * out(seg(ts, 1550 + n * 60, 2150 + n * 60)) * (1 + 0.07 * Math.sin(t / 700 + n * 1.7)), 0, 1))
    }
    star(cx, cy, 56 * grow * (1 + 0.16 * Math.sin(Math.PI * e)) * (1 - open), (1 - grow) * -1.5708 + open * 1.5708, 1 - open * open, shapePath(shape))
  }

  const REST = 1e5 // a time long after every animation has finished
  let t0: number | null = null
  let s0: number | null = null
  let raf = 0
  let seen = false
  let met = false
  let stopped = false
  const frame = (now: number) => {
    raf = 0
    if (stopped) return
    if (t0 === null) t0 = now
    if (met && s0 === null) s0 = now
    draw(now - t0, s0 === null ? -1 : now - s0)
    if (seen) raf = requestAnimationFrame(frame)
  }
  const redraw = () => {
    size()
    if (reduce) draw(REST, REST)
    else if (t0 !== null && !raf) {
      const now = performance.now()
      draw(now - t0, s0 === null ? -1 : now - s0)
    }
  }

  size()
  const ro = new ResizeObserver(redraw)
  ro.observe(fx)
  void document.fonts?.ready.then(redraw)
  const cleanups: (() => void)[] = [() => ro.disconnect()]

  if (reduce || !('IntersectionObserver' in window)) {
    draw(REST, REST)
  } else {
    const seenIO = new IntersectionObserver(
      (es) => {
        seen = es[es.length - 1].isIntersecting
        if (seen && !raf) raf = requestAnimationFrame(frame)
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    seenIO.observe(fx)
    const meet = new IntersectionObserver(
      (es) => {
        if (es[es.length - 1].isIntersecting) {
          met = true
          meet.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    meet.observe(spot)
    cleanups.push(() => seenIO.disconnect(), () => meet.disconnect())

    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const move = (ev: PointerEvent) => {
        if (ev.pointerType !== 'mouse') return
        const r = fx.getBoundingClientRect()
        ptr = { x: ev.clientX - r.left, y: ev.clientY - r.top }
      }
      const leave = () => {
        ptr = null
      }
      fx.addEventListener('pointermove', move)
      fx.addEventListener('pointerleave', leave)
      cleanups.push(() => fx.removeEventListener('pointermove', move), () => fx.removeEventListener('pointerleave', leave))
    }
  }

  return () => {
    stopped = true
    cancelAnimationFrame(raf)
    cleanups.forEach((f) => f())
  }
}
