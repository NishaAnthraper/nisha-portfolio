'use client'
// Home: hero, photo, four highlights, and the work in three tabs.
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { ALL, STATS, TABS, type TabId } from '../data/content'
import { CaseRow } from '../components/CaseRow'
import { Arrow, Icon } from '../components/Icons'
import { useEnter, useStored } from '../lib/hooks'
import { reduce } from '../lib/motion'
import { resetPixelDissolve } from '../effects/pixelDissolve'

export function HomeView() {
  const root = useRef<HTMLDivElement>(null)
  // the chosen tab is remembered in this browser between visits
  const [tab, setTab] = useStored<TabId>('na-tab', 'lead')

  // fade in anything new, such as the rows of a newly chosen tab
  useEnter(root, [tab])

  return (
    <div className="wrap" ref={root}>
      <section className="home-hero">
        <div className="home-hero__text">
          <p className="home-eyebrow">
            <span className="ey ey--name"><span>Nisha Anthraper</span></span>
            <span className="ey ey--sep"><span>{'//'}</span></span>
            <span className="ey"><span>Forward-deployed design</span></span>
          </p>
          <h1 className="display" data-bits data-enter>
            Designing AI products, and the agentic workflows behind them.
          </h1>
          <p className="lead" data-enter>
            Research, strategy, design and agentic coding. 10 years across regulated industries, and now I embed with teams, build with AI agents, and hand over what works.
          </p>
          <p className="ctas" data-enter>
            <a
              className="link"
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('work')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
              }}
            >
              Read the work
            </a>
            <Link className="link" href="/about">About me</Link>
          </p>
        </div>
        {/* the colour photo sits under a black and white copy that fades out on hover */}
        <figure className="reel reel--photo" data-enter>
          <Image className="reel__img" src="/hero.jpg" alt="Nisha Anthraper" width={724} height={1013} sizes="288px" loading="eager" />
          <Image className="reel__img reel__bw" src="/hero-bw.jpg" alt="" aria-hidden="true" width={724} height={1013} sizes="288px" loading="eager" />
        </figure>
      </section>

      <section className="hero-stats" aria-label="Highlights" data-enter>
        {STATS.map((s) => (
          <Link className="hero-stat" href={s.go} key={s.l}>
            <span className="slabel">{s.l}</span>
            <b>{s.n}</b>
            <p>{s.p}</p>
            <span className="cta">{s.c}<Arrow /></span>
          </Link>
        ))}
      </section>

      <section id="work" aria-label="Work">
        {/* UI SDK Tabs: arrow keys, focus and ARIA come from the library; the look is ours. */}
        <Tabs
          value={tab}
          onValueChange={(v) => {
            if (!v) return
            setTab(v as TabId)
            resetPixelDissolve()
          }}
        >
          <TabsList className="tabs" aria-label="Cases">
            {TABS.map((t) => (
              <TabsTab key={t.id} value={t.id} className="tab">
                <Icon name={t.icon} />
                {t.name}
              </TabsTab>
            ))}
            <TabsIndicator className="tabs__bar" />
          </TabsList>
          {TABS.map((t) => (
            <TabsPanel key={t.id} value={t.id} className="tp">
              {ALL.filter((c) => c.tab === t.id).map((c) => (
                <CaseRow key={c.label + c.year} c={c} />
              ))}
              {t.id === 'ai' && (
                <p className="studio">Dashed lines mark copy still to write. Product screens in the cases are redrawn without company data.</p>
              )}
            </TabsPanel>
          ))}
        </Tabs>
      </section>
    </div>
  )
}
