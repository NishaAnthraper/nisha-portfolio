'use client'
// About: portrait and practice on the left, bio, experience and writing on the right.
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useEnter } from '../lib/hooks'
import { EXPERIENCE, WRITING, LINKEDIN, MEDIUM } from '../data/content'
import { Arrow, RedStar } from '../components/Icons'

export function AboutView() {
  const root = useRef<HTMLDivElement>(null)
  useEnter(root)
  // Add about.jpg to the public folder and it appears here; until then, the red star holds the space.
  const [portrait, setPortrait] = useState<string | null>(null)
  useEffect(() => {
    const src = '/about.jpg'
    const img = new Image()
    img.onload = () => setPortrait(src)
    img.src = src
  }, [])

  return (
    <div className="wrap about" ref={root}>
      <aside className="side" data-enter>
        <div className="portrait">
          {/* a plain <img>: this photo is optional, so it isn't known when the site is built */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {portrait ? <img src={portrait} alt="Nisha Anthraper" /> : <RedStar />}
        </div>
        <div>
          <h2 className="subtitle">Nisha Anthraper</h2>
          <p>Based in the United States.</p>
        </div>
        <div>
          <span className="slabel">Practice</span>
          <div className="rows">
            <span>AI and agentic UX</span>
            <span>Research-led strategy</span>
            <span>Design systems and governance</span>
            <span>Design-to-code</span>
            <span>Building UX practice</span>
          </div>
        </div>
        <div>
          <span className="slabel">Tools</span>
          <div className="rows">
            <span>Figma, Figma MCP,</span>
            <span>Claude Code, Claude Design</span>
          </div>
        </div>
        <p className="links">
          <a className="link" href={LINKEDIN}>LinkedIn<Arrow out /></a>
          <a className="link" href={MEDIUM}>Medium<Arrow out /></a>
        </p>
      </aside>

      <div className="about__intro">
        <span className="label">About</span>
        <h1 className="display" data-enter>Composition first, detail last.</h1>
        <div className="bio" data-enter>
          <p>
            I lead UX vision and product strategy at Bristol Myers Squibb, from research and design to design systems and agentic workflows. After a decade building products, I focus on the work before design starts: reframing the problem and getting teams to the same truth.
          </p>
        </div>

        <div className="jobs-head">
          <span className="label">Experience</span>
          <span className="slabel">2015 to now</span>
        </div>
        <ul className="jobs">
          {EXPERIENCE.map((x) => (
            <li className={'job' + (x.cur ? ' cur' : '')} key={x.r}>
              <h3 className="subtitle">{x.c}</h3>
              <span className="yr">{x.y}</span>
              <span className="r">{x.r}</span>
              {x.d && <p className="d">{x.d}</p>}
            </li>
          ))}
        </ul>

        <div className="jobs-head">
          <span className="label">Speaking and writing</span>
        </div>
        <ul className="writes">
          {WRITING.map((w) => (
            <li key={w[2]}>
              <h3 className="subtitle">{w[2]}</h3>
              <span className="yr" style={{ font: 'var(--small)', color: 'var(--muted)' }}>{w[0]}</span>
              <span className="r">{w[1]} · {w[3]}</span>
            </li>
          ))}
        </ul>

        <p className="title close-line">Open to conversations about UX leadership and building design teams.</p>
        <p className="close-links">
          <Link className="link" href="/contact">Get in touch<Arrow /></Link>
          <a className="link" href={LINKEDIN}>LinkedIn<Arrow out /></a>
        </p>
      </div>
    </div>
  )
}
