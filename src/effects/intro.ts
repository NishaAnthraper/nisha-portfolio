// Entrance: a red screen where Taurus links up, merges into one star, the red breaks into bits and
// the star flies to the menu, changing shape as it goes. Once a session (index.html sets
// data-intro before the page draws); a press, a key or a scroll opens it at once.
import { rnd, clamp, seg, io, out, noise, PAPER, RED } from '../lib/motion'
import { STAR, CONSTELLATION, shapePath, mixShape, type Shape } from '../lib/star'

export function startIntro() {
  const root = document.documentElement
  if (!root.hasAttribute('data-intro') || root.getAttribute('data-intro') === 'run') return

  // The scene is drawn on a 1440 by 900 stage, scaled to cover the window.
  const W = 1440, H = 900
  const SP = new Path2D(STAR)
  const view = document.createElement('canvas')
  view.className = 'intro'
  view.setAttribute('aria-hidden', 'true')
  document.body.appendChild(view)
  const g = view.getContext('2d')!
  root.setAttribute('data-intro', 'run')
  root.setAttribute('data-intro-star', '')

  let dpr = 1, k = 1, ox = 0, oy = 0
  let tex: HTMLCanvasElement | null = null
  const size = () => {
    const vw = root.clientWidth
    const vh = innerHeight
    dpr = Math.min(devicePixelRatio || 1, 2)
    k = Math.max(vw / W, vh / H)
    ox = (vw - W * k) / 2
    oy = (vh - H * k) / 2
    view.width = Math.round(vw * dpr)
    view.height = Math.round(vh * dpr)
    tex = null
  }

  const star = (x: number, y: number, sz: number, rot: number, color: string, alpha: number, mode?: GlobalCompositeOperation | null, path?: Path2D) => {
    if (sz <= 0.2 || alpha <= 0) return
    g.save()
    if (mode) g.globalCompositeOperation = mode
    g.translate(x, y)
    if (rot) g.rotate(rot)
    g.scale(sz / 100, sz / 100)
    g.translate(-50, -50)
    g.globalAlpha = alpha
    g.fillStyle = color
    g.fill(path ?? SP)
    g.restore()
  }
  // a fine grid of dots, drawn once into a texture
  const bits = (alpha: number, pitch: number, dot: number) => {
    if (alpha <= 0) return
    if (!tex) {
      tex = document.createElement('canvas')
      tex.width = view.width
      tex.height = view.height
      const p = tex.getContext('2d')!
      p.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy)
      p.fillStyle = PAPER
      for (let y = 4; y < H + 6; y += pitch) for (let x = 4; x < W + 6; x += pitch) p.fillRect(x - dot / 2, y - dot / 2, dot, dot)
    }
    g.save()
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.globalAlpha = alpha
    g.drawImage(tex, 0, 0)
    g.restore()
  }
  const twinkle = (t: number, alpha: number, pitch: number, count: number, dot: number, tick: number) => {
    if (alpha <= 0) return
    const q = Math.floor(t / tick)
    g.fillStyle = PAPER
    g.globalAlpha = alpha
    for (let n = 0; n < count; n++) {
      const x = 4 + pitch * Math.floor((rnd(q * 91 + n * 3 + 1) * W) / pitch)
      const y = 4 + pitch * Math.floor((rnd(q * 57 + n * 5 + 2) * H) / pitch)
      g.fillRect(x - dot / 2, y - dot / 2, dot, dot)
    }
    g.globalAlpha = 1
  }
  const corners = (alpha: number) => {
    if (alpha <= 0) return
    const m = 24, l = 14
    const x0 = Math.max(0, -ox / k) + m, y0 = Math.max(0, -oy / k) + m
    const x1 = W - Math.max(0, -ox / k) - m, y1 = H - Math.max(0, -oy / k) - m
    g.globalAlpha = alpha
    g.fillStyle = PAPER
    ;[[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach((c) => {
      g.fillRect(c[2] > 0 ? c[0] : c[0] - l, c[3] > 0 ? c[1] : c[1] - 1, l, 1)
      g.fillRect(c[2] > 0 ? c[0] : c[0] - 1, c[3] > 0 ? c[1] : c[1] - l, 1, l)
    })
    g.globalAlpha = 1
  }
  const label = (text: string, x: number, y: number, alpha: number) => {
    if (alpha <= 0) return
    g.globalAlpha = alpha
    g.fillStyle = PAPER
    g.font = "500 12px 'Instrument Sans', sans-serif"
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(text, x, y)
    g.globalAlpha = 1
  }

  const CX = 720, CY = 450, G = 8, COLS = 180, ROWS = 113, DEG = 14, BIG = 72
  const chain = CONSTELLATION.sky.map((p) => [CX + p[0] * DEG, 440 + p[1] * DEG, p[2]])
  const path = CONSTELLATION.path
  // the timeline, in milliseconds
  const T = { link: 200, step: 400, merge: 2300, born: 2450, hold: 3100, open: 3250, fly: 3400, land: 4500, clear: 4500, rest: 7500, total: 7550 }
  const SHAPES: Shape[] = [
    [48, 13.5, 2, -32, 6, -21],
    [48, 21.5, 1, -15, 3.5, -7.5],
    [44, 19.5, 6.5, -37, 13, -27.5],
    [50, 7.5, 1, -30, 2, -13],
  ]
  const ORDER = [0, 1, 2, 3, 0, 1, 2, 3, 0]
  const morph = (t: number) => {
    const from = T.hold - 150
    const slot = (T.rest - 250 - from) / (ORDER.length - 1)
    const x = Math.max(0, Math.min(ORDER.length - 1.0001, (t - from) / slot))
    const i = Math.floor(x)
    const e = io(clamp((x - i) / 0.62))
    return { path: shapePath(mixShape(SHAPES[ORDER[i]], SHAPES[ORDER[i + 1]], e)), pulse: 1 + 0.16 * Math.sin(Math.PI * e) }
  }
  const field: { x: number; y: number; star: boolean; size: number; a: number; d: number; ph: number }[] = []
  for (let j = 0; j < 9; j++)
    for (let i = 0; i < 15; i++) {
      const n = j * 15 + i
      const x = 48 + i * 96 + (rnd(n * 3 + 1) - 0.5) * 84
      const y = 50 + j * 100 + (rnd(n * 3 + 2) - 0.5) * 84
      if (Math.hypot(x - CX, y - 440) < 160 || (Math.abs(x - CX) < 220 && y > 770)) continue
      const isStar = rnd(n * 13 + 7) < 0.42
      field.push({ x, y, star: isStar, size: isStar ? 6 + rnd(n * 3 + 3) * 6 : 2 + Math.floor(rnd(n * 3 + 3) * 2.4), a: 0.4 + rnd(n * 7 + 5) * 0.45, d: rnd(n * 5 + 9), ph: rnd(n * 11 + 4) * 6.28 })
    }
  // when each 8px cell of red breaks away: the middle goes first
  const th = new Float32Array(COLS * ROWS)
  for (let r = 0; r < ROWS; r++)
    for (let q = 0; q < COLS; q++) {
      let v = 0.5 * noise(q / 13, r / 13) + 0.22 * noise(q / 4.5 + 40, r / 4.5 + 40) + 0.28 * rnd(r * COLS + q)
      v = 0.1 + 0.9 * clamp((v - 0.2) / 0.6)
      const d = Math.hypot(q * G + G / 2 - CX, r * G + G / 2 - CY)
      let near = clamp((d - 50) / 240 + (noise(q / 6 + 9, r / 6 + 9) - 0.5) * 0.7)
      near = near * near * (3 - 2 * near)
      th[r * COLS + q] = (0.012 + 0.03 * rnd(r * 7 + q * 13)) * (1 - near) + v * near
    }
  const navStar = document.querySelector('.nav__start svg')
  const target = () => {
    const q = navStar ? navStar.getBoundingClientRect() : { left: 24, top: 24, width: 16, height: 16 }
    return { x: (q.left + q.width / 2 - ox) / k, y: (q.top + q.height / 2 - oy) / k, size: q.width / k }
  }

  const draw = (t: number) => {
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.globalCompositeOperation = 'source-over'
    g.globalAlpha = 1
    g.clearRect(0, 0, view.width, view.height)
    g.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy)
    const to = target()
    const grow = out(seg(t, T.born, T.hold))
    const fl = io(seg(t, T.fly, T.land))
    const cpx = CX - 60, cpy = to.y + 90
    // the star flies along a curve to the nav's star
    const sx = (1 - fl) * (1 - fl) * CX + 2 * (1 - fl) * fl * cpx + fl * fl * to.x
    const sy = (1 - fl) * (1 - fl) * CY + 2 * (1 - fl) * fl * cpy + fl * fl * to.y
    const mo = morph(t)
    const rot = t < T.fly ? (1 - grow) * -1.5708 : fl * 3.14159
    const ss = (t < T.fly ? BIG * grow : BIG + (to.size - BIG) * fl) * mo.pulse
    if (t >= T.clear) {
      star(sx, sy, ss, rot, RED, 1, null, mo.path)
      return
    }
    const gone = seg(t, T.open, T.open + 300)
    const m = seg(t, T.merge, T.hold - 150)
    g.fillStyle = RED
    g.fillRect(-ox / k - 2, -oy / k - 2, root.clientWidth / k + 4, innerHeight / k + 4)
    bits(0.26 * seg(t, 0, 500) * (1 - gone), G, 2)
    twinkle(t, 0.65 * seg(t, 150, 600) * (1 - gone), G, 130, 3, 150)
    corners(0.8 * seg(t, 150, 600) * (1 - gone))
    field.forEach((f) => {
      const born = 120 + f.d * 1100
      if (t < born) return
      const mi = io(seg(t, T.merge + f.d * 150, T.hold - 200 + f.d * 150))
      const a = (t - born < 140 ? 1 : f.a * (Math.sin(t / 520 + f.ph) > 0 ? 1 : 0.5)) * (1 - mi * mi * mi)
      const fx = f.x + (CX - f.x) * mi
      const fy = f.y + (CY - f.y) * mi
      if (f.star) star(fx, fy, f.size * (1 - 0.4 * mi), 0, PAPER, a)
      else if (a > 0) {
        g.globalAlpha = a
        g.fillStyle = PAPER
        g.fillRect(fx - f.size / 2, fy - f.size / 2, f.size, f.size)
        g.globalAlpha = 1
      }
    })
    // Taurus links up star by star, then merges into one
    const mc = io(m)
    const pts = chain.map((c) => [c[0] + (CX - c[0]) * mc, c[1] + (CY - c[1]) * mc])
    const head = (t - T.link) / T.step
    if (head > 0 && m < 1) {
      g.fillStyle = PAPER
      for (let i = 1; i < path.length; i++) {
        const part = clamp(head - (i - 1))
        if (part <= 0) break
        const ax = pts[path[i - 1]][0], ay = pts[path[i - 1]][1], bx = pts[path[i]][0], by = pts[path[i]][1]
        const count = Math.max(2, Math.floor(Math.hypot(bx - ax, by - ay) / 6))
        const reach = Math.floor(count * io(part))
        g.globalAlpha = 0.95 * (1 - m)
        for (let n = 1; n < reach; n++) g.fillRect(ax + ((bx - ax) * n) / count - 1, ay + ((by - ay) * n) / count - 1, 2, 2)
        if (part < 1 && reach > 0) g.fillRect(ax + ((bx - ax) * reach) / count - 2.5, ay + ((by - ay) * reach) / count - 2.5, 5, 5)
      }
      g.globalAlpha = 1
    }
    chain.forEach((c, i) => {
      const since = t - (T.link + path.indexOf(i) * T.step)
      const lit = since > 0
      let pop = lit ? 1 + 0.6 * (1 - out(seg(since, 0, 420))) : 1
      if (i === path[path.length - 1] && path.indexOf(i) !== path.length - 1) {
        const back = t - (T.link + (path.length - 1) * T.step)
        if (back > 0) pop += 0.6 * (1 - out(seg(back, 0, 420)))
      }
      star(pts[i][0], pts[i][1], c[2] * (lit ? 1 : 0.6) * pop * (1 - 0.5 * mc), 0, PAPER, (lit ? 1 : 0.55 * seg(t, 250 + i * 90, 420 + i * 90)) * (1 - mc * mc * mc))
    })
    // the loading bar and percentage
    const u = seg(t, T.link - 150, T.merge)
    const prog = u >= 1 ? 1 : 0.45 * u + (0.55 * Math.floor(u * 7)) / 7
    const la = seg(t, T.link - 200, T.link + 50) * (1 - seg(t, T.merge + 120, T.merge + 450))
    if (la > 0) {
      const n = Math.floor(prog * 40)
      g.fillStyle = PAPER
      g.globalAlpha = la
      for (let i = 0; i < 40; i++) {
        const sz = i < n ? 4 : 2
        g.fillRect(564 + i * 8 - sz / 2, 812 - sz / 2, sz, sz)
      }
      g.globalAlpha = 1
      label(Math.floor(prog * 100) + '%', CX, 834, la)
    }
    star(sx, sy, ss, rot, PAPER, 1, null, mo.path)
    // the red breaks into bits and the page shows through
    if (t >= T.open) {
      let p = seg(t, T.open, T.clear)
      p = p * p * (3 - 2 * p) * 1.02
      g.globalCompositeOperation = 'destination-out'
      g.fillStyle = '#000'
      const x0 = Math.floor(-ox / k / G) - 1, x1 = Math.ceil((root.clientWidth - ox) / k / G) + 1
      const y0 = Math.floor(-oy / k / G) - 1, y1 = Math.ceil((innerHeight - oy) / k / G) + 1
      for (let r = y0; r <= y1; r++) {
        let run: number | null = null
        for (let q = x0; q <= x1 + 1; q++) {
          const v = q > x1 ? 9 : th[Math.min(ROWS - 1, Math.max(0, r)) * COLS + Math.min(COLS - 1, Math.max(0, q))]
          if (v < p) {
            if (run === null) run = q
            continue
          }
          if (run !== null) {
            g.fillRect(run * G - 0.5, r * G - 0.5, (q - run) * G + 1, G + 1)
            run = null
          }
        }
      }
      g.globalCompositeOperation = 'source-over'
      star(sx, sy, ss, rot, RED, 1, 'destination-over', mo.path)
    }
  }

  let t0 = performance.now()
  let opened = false
  const reveal = () => {
    if (!opened) {
      opened = true
      root.removeAttribute('data-intro')
    }
  }
  const skip = () => {
    const t = performance.now() - t0
    if (t < T.open) t0 = performance.now() - T.open
  }
  const SKIP_ON = ['pointerdown', 'keydown', 'wheel', 'touchstart']
  const end = () => {
    view.remove()
    reveal()
    root.removeAttribute('data-intro-star')
    removeEventListener('resize', size)
    SKIP_ON.forEach((e) => removeEventListener(e, skip))
  }
  SKIP_ON.forEach((e) => addEventListener(e, skip, { passive: true }))
  addEventListener('resize', size)
  size()
  const frame = (now: number) => {
    const t = now - t0
    if (t >= T.total) {
      end()
      return
    }
    if (t >= T.open) reveal()
    draw(t)
    requestAnimationFrame(frame)
  }
  let started = false
  const start = () => {
    if (started) return
    started = true
    t0 = performance.now()
    draw(0)
    requestAnimationFrame(frame)
  }
  if (document.fonts?.ready) {
    void document.fonts.ready.then(start)
    setTimeout(start, 1500)
  } else start()
}
