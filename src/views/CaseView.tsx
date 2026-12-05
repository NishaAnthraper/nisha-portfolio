'use client'
// A case page: summary, a step player that plays itself, at a glance, contents and chapters.
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import Link from 'next/link'
import { CASES, caseHref, type Case } from '../data/content'
import { Arrow, Icon } from '../components/Icons'
import { Meta } from '../components/Ph'
import { reduce } from '../lib/motion'
import { useEnter } from '../lib/hooks'

const STEP_MS = 4200 // how long each step shows while the player plays
const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The step player. The steps are UI SDK Tabs (arrow keys and ARIA included).
 * It plays itself while on screen, pauses on hover, and stops once someone picks a step.
 */
function StepPlayer({ c }: { c: Case }) {
  const N = c.steps.length
  const [s, setS] = useState(0)
  const fill = useRef<HTMLDivElement>(null)
  const cover = useRef<HTMLElement>(null)
  // the playback state changes every frame, so it lives in a ref, not in React state
  const play = useRef({ start: 0, paused: false as boolean | 'hover', seen: false, s: 0 })

  const show = (k: number, by: 'auto' | 'person') => {
    const next = (k + N) % N
    play.current.s = next
    play.current.start = performance.now()
    if (by === 'person') play.current.paused = true
    setS(next)
    if (fill.current && (reduce || by === 'person')) fill.current.style.transform = `scaleX(${(next + 1) / N})`
  }

  useEffect(() => {
    if (reduce) {
      if (fill.current) fill.current.style.transform = `scaleX(${1 / N})`
      return
    }
    let raf = 0
    const loop = (now: number) => {
      const p = play.current
      if (!p.paused && p.seen) {
        const f = Math.min(1, (now - p.start) / STEP_MS)
        if (fill.current) fill.current.style.transform = `scaleX(${(p.s + f) / N})`
        if (f >= 1) show(p.s + 1, 'auto')
      }
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(
      (es) => {
        play.current.seen = es[0].isIntersecting
        if (play.current.seen) play.current.start = performance.now()
      },
      { threshold: 0.4 },
    )
    io.observe(cover.current!)
    raf = requestAnimationFrame(loop)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <figure
      className="cover"
      data-enter
      ref={cover}
      onPointerEnter={() => {
        if (!play.current.paused) play.current.paused = 'hover'
      }}
      onPointerLeave={() => {
        if (play.current.paused === 'hover') {
          play.current.paused = false
          play.current.start = performance.now()
        }
      }}
    >
      <div className="cover__pic">
        <Tabs value={String(s)} onValueChange={(v) => v !== null && show(Number(v), 'person')}>
          <TabsList className="flow" aria-label="Steps">
            {c.steps.map((st, k) => (
              <TabsTab key={k} value={String(k)} className={'fn' + (k < s ? ' done' : '')}>
                <small>{pad(k + 1)}</small>
                <b>{st.n}</b>
              </TabsTab>
            ))}
          </TabsList>
          {c.steps.map((st, k) => (
            <TabsPanel key={k} value={String(k)} className="detail" aria-live="polite">
              <div>
                <span className="slabel">Step {k + 1}</span>
                <h3 className="subtitle" style={{ margin: '4px 0 8px' }}>{st.t}</h3>
                <p>{st.p}</p>
              </div>
              <div className="chips">
                {st.side.map((x) => (
                  <div className={'chip' + (x[2] ? ' sel' : '')} key={x[0]}>
                    {x[0]}
                    <i>{x[1]}</i>
                  </div>
                ))}
              </div>
            </TabsPanel>
          ))}
        </Tabs>
      </div>
      <div
        className="bar"
        aria-hidden="true"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          show(Math.floor(((e.clientX - r.left) / r.width) * N), 'person')
        }}
      >
        <div className="bar__track" />
        <div className="bar__fill" ref={fill} />
        {c.steps.slice(1).map((_, k) => (
          <div className="bar__tick" key={k} style={{ left: `${(((k + 1) / N) * 100).toFixed(3)}%` }} />
        ))}
        <div className="bar__text">
          <span className="bar__n">{s + 1} / {N}</span>
          <span className="bar__name">{c.steps[s].n}</span>
        </div>
      </div>
    </figure>
  )
}

const toChapter = (k: number) => (e: MouseEvent) => {
  e.preventDefault()
  document.getElementById('ch-' + k)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

export function CaseView({ slug }: { slug: string }) {
  const c = CASES.find((x) => x.slug === slug)!
  const next = CASES[(CASES.indexOf(c) + 1) % CASES.length]
  const [current, setCurrent] = useState<number | null>(null)
  const root = useRef<HTMLElement>(null)
  useEnter(root)

  // highlight the chapter being read in the contents
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((en) => en.isIntersecting && setCurrent(Number(en.target.id.slice(3)))),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    document.querySelectorAll('.chapter').forEach((x) => io.observe(x))
    return () => io.disconnect()
  }, [c])

  return (
    <article className="wrap" ref={root}>
      <header className="case-hero">
        <Meta {...c} />
        <h1 className="display">{c.title}</h1>
        <p className="lead">{c.summary}</p>
        <div className="facts">
          {c.facts.map((f) => (
            <div key={f[0]}>
              <span className="slabel">{f[0]}</span>
              <span className="v">{f[1]}</span>
            </div>
          ))}
          <div className="full">
            <span className="slabel">What I did</span>
            <div className="pills">
              {c.did.map((d) => <span key={d}>{d}</span>)}
            </div>
          </div>
        </div>
      </header>

      <StepPlayer c={c} key={c.slug} />

      {c.glance && (
        <section className="sec" data-enter>
          <div className="sec-head"><span className="label">At a glance</span></div>
          <div className="glance">
            {c.glance.map((g) => (
              <div key={g[0]}>
                <h3 className="subtitle">{g[0]}</h3>
                <p>{g[1]}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {c.phases && (
        <section className="sec" data-enter>
          <div className="sec-head"><span className="label">Five steps</span></div>
          <div className="phases">
            {c.phases.map((p, k) => (
              <a href={'#ch-' + p[3]} onClick={toChapter(p[3])} key={p[1]}>
                <Icon name={p[0]} />
                <span className="slabel">Step {k + 1}</span>
                <span className="ul">{p[1]}</span>
                <span>{p[2]}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="case-body">
        <nav className="toc" aria-label="Contents">
          <span className="label" style={{ marginBottom: 8 }}>Contents</span>
          {c.chapters.map((h, k) => (
            <a href={'#ch-' + k} onClick={toChapter(k)} className={k === current ? 'on' : undefined} key={h.h}>
              <i>{pad(k + 1)}</i>
              {h.h}
            </a>
          ))}
        </nav>
        <div>
          {c.chapters.map((h, k) => (
            <section className="chapter" id={'ch-' + k} key={h.h}>
              <span className="num">{pad(k + 1)}</span>
              <h2 className="title">{h.h}</h2>
              {h.body}
            </section>
          ))}
        </div>
      </div>

      <section className="next">
        <div className="sec-head">
          <span className="label">Next case</span>
          <span className="label">{pad(CASES.indexOf(next) + 1)} / {pad(CASES.length)}</span>
        </div>
        <Link className="next__row case-row" href={caseHref(next.slug)}>
          <span className="meta">{next.label} · {next.year}</span>
          <span>
            <span className="title" style={{ display: 'block' }}>{next.title}</span>
            <span className="cta">Read the case<Arrow /></span>
          </span>
        </Link>
      </section>
    </article>
  )
}
