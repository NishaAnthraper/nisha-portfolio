'use client'
// The red footer with its sky. The drawing lives in effects/footerSky.ts; this file is the markup.
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { startFooterSky } from '../effects/footerSky'
import { useEnter } from '../lib/hooks'
import { Arrow } from './Icons'

export function Footer() {
  const fx = useRef<HTMLElement>(null)
  const sky = useRef<HTMLCanvasElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const spot = useRef<HTMLDivElement>(null)

  useEffect(() => startFooterSky(fx.current!, sky.current!, inner.current!, spot.current!), [])
  useEnter(fx)

  return (
    <footer className="fx" ref={fx}>
      <canvas className="fx__sky" ref={sky} aria-hidden="true" />
      <div className="fx__in" ref={inner}>
        <div className="fx__spot" ref={spot} aria-hidden="true" />
        <p className="title fx__say" data-enter>
          Great products, like great paintings, are mostly decisions about what belongs in the frame.
        </p>
        <p className="fx__open" data-enter>
          Open to conversations about UX leadership, design strategy, and building teams in regulated spaces.
        </p>
        <p className="fx__more" data-enter>
          <Link className="link" href="/about">More about me<Arrow /></Link>
        </p>
        <p className="fx__name" role="img" aria-label="Nisha Anthraper" />
      </div>
    </footer>
  )
}
