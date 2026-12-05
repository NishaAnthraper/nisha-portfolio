// The four-point star used in the nav, the footer and the entrance, and the Taurus constellation.

/** The star as an SVG path in a 100 by 100 box. */
export const STAR = 'M50 2C54 34 66 46 98 50C66 54 54 66 50 98C46 66 34 54 2 50C34 46 46 34 50 2Z'

/**
 * Taurus as it is drawn in the sky, north up and east to the left:
 * Elnath (beta), epsilon, gamma, Aldebaran (alpha), zeta.
 * The Hyades V is the face, Aldebaran its eye, the horns run out to Elnath and zeta.
 * Each star is [x, y, size], x and y in degrees of sky.
 */
export const CONSTELLATION = {
  sky: [
    [-5.2, -5.3, 18],
    [5.7, 2.4, 12],
    [7.5, 5.3, 12],
    [4.3, 4.6, 20],
    [-7.5, 0.8, 14],
  ] as [number, number, number][],
  path: [0, 1, 2, 3, 4],
}

/** A star shape: tip radius, radius at 45 degrees, then two bezier control points. */
export type Shape = [number, number, number, number, number, number]

const turn = (x: number, y: number, q: number): [number, number] => {
  for (let i = 0; i < q; i++) {
    const s = -y
    y = x
    x = s
  }
  return [50 + x, 50 + y]
}

/** Draws a star shape as a canvas path, so one star can morph smoothly into another. */
export const shapePath = (p: number[]) => {
  const d = new Path2D()
  const a = p[0]
  const m = p[1]
  const s0 = turn(0, -a, 0)
  d.moveTo(s0[0], s0[1])
  for (let q = 0; q < 4; q++) {
    let u = turn(p[2], p[3], q)
    let v = turn(p[4], p[5], q)
    let w = turn(m, -m, q)
    d.bezierCurveTo(u[0], u[1], v[0], v[1], w[0], w[1])
    u = turn(-p[5], -p[4], q)
    v = turn(-p[3], -p[2], q)
    w = turn(a, 0, q)
    d.bezierCurveTo(u[0], u[1], v[0], v[1], w[0], w[1])
  }
  d.closePath()
  return d
}

/** Mixes shape a into shape b; e runs from 0 to 1. */
export const mixShape = (a: Shape, b: Shape, e: number) => a.map((n, i) => n + (b[i] - n) * e)
