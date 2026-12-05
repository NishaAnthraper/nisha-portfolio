// The sticky header: name, links, a Projects sheet that opens on hover or press, and the phone menu.
import { useEffect, useRef, useState } from 'react'
import { ALL, CASES, TABS, LINKEDIN, EMAIL, isCase } from '../data/content'
import { Chevron, Icon, RedStar } from './Icons'

export type PageKey = 'home' | 'case' | 'about' | 'contact'

export function Header({ page, hash }: { page: PageKey; hash: string }) {
  // Each menu remembers the page it was opened on, so going to a new page closes it.
  const [sheetOn, setSheetOn] = useState<string | null>(null)
  const [menuOn, setMenuOn] = useState<string | null>(null)
  const sheetOpen = sheetOn === hash
  const menuOpen = menuOn === hash
  const [subOpen, setSubOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pinned = useRef(false) // opened by a press, so it stays open when the pointer leaves
  const timer = useRef(0)
  const head = useRef<HTMLElement>(null)
  const projBtn = useRef<HTMLButtonElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  const setSheet = (open: boolean, pin = false) => {
    clearTimeout(timer.current)
    pinned.current = open && pin
    setSheetOn(open ? hash : null)
  }
  const closeMenu = (refocus = false) => {
    setMenuOn(null)
    if (refocus) burger.current?.focus()
  }

  // the page behind the phone menu doesn't scroll while it's open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 4)
    const onClick = (e: MouseEvent) => {
      if (head.current && !head.current.contains(e.target as Node)) setSheetOn(null)
    }
    addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', onClick)
    return () => {
      removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (sheetOpen) {
        const inside = head.current?.querySelector('.sheet')?.contains(document.activeElement)
        setSheetOn(null)
        if (inside) projBtn.current?.focus()
      }
      if (menuOpen) closeMenu(true)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [sheetOpen, menuOpen])

  const fine = () => matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)').matches

  return (
    <>
      <header
        className={'top' + (scrolled ? ' scrolled' : '')}
        id="top"
        ref={head}
        onPointerEnter={() => clearTimeout(timer.current)}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse' && sheetOpen && !pinned.current) timer.current = window.setTimeout(() => setSheet(false), 250)
        }}
      >
        <nav className="wrap nav" aria-label="Main">
          <a className="nav__start" href="#home" aria-label="Nisha Anthraper, home">
            <RedStar />
            <span className="nav__otw ul">Nisha Anthraper</span>
          </a>
          <div className="nav__links">
            <a href="#home" className={page === 'home' ? 'on' : undefined}>Home</a>
            <button
              type="button"
              ref={projBtn}
              aria-expanded={sheetOpen}
              aria-controls="sheet"
              className={page === 'case' ? 'on' : undefined}
              onClick={(e) => {
                e.preventDefault()
                setSheet(!(sheetOpen && pinned.current), true)
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse' && fine() && !sheetOpen) setSheet(true)
              }}
            >
              Projects <Chevron />
            </button>
            <a href="#about" className={page === 'about' ? 'on' : undefined}>About</a>
            <a href="#contact" className={page === 'contact' ? 'on' : undefined}>Contact</a>
          </div>
          <div className="nav__end">
            <a className="ul" href={LINKEDIN}>LinkedIn</a>
          </div>
          <button
            className="burger"
            type="button"
            ref={burger}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOn(hash)
              requestAnimationFrame(() => closeBtn.current?.focus())
            }}
          >
            <span />
            <span />
          </button>
        </nav>
        <div className={'sheet' + (sheetOpen ? ' open' : '')} id="sheet" inert={!sheetOpen}>
          <div className="wrap sheet__cols">
            {TABS.map((t) => (
              <div key={t.id}>
                <h4 className="label">
                  <Icon name={t.icon} />
                  {t.name}
                </h4>
                <ul>
                  {ALL.filter((c) => c.tab === t.id && !('ph' in c && c.ph)).map((c) =>
                    isCase(c) ? (
                      <li key={c.slug}>
                        <a href={'#' + c.slug}>
                          <small>{c.label} · {c.domain}</small>
                          <span className="ul">{c.title}</span>
                        </a>
                      </li>
                    ) : (
                      <li key={c.label}>
                        <a className="dis" aria-disabled="true">
                          <small>{c.label} · Case in progress</small>
                          <span className="ul">{c.title}</span>
                        </a>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div
        className={'mm' + (menuOpen ? ' open' : '')}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a[href^="#"]')) closeMenu()
        }}
      >
        <div className="mm__head">
          <a className="nav__start" href="#home">
            <RedStar />
            <span className="nav__otw">Nisha Anthraper</span>
          </a>
          <button className="mm__x" type="button" aria-label="Close menu" ref={closeBtn} onClick={() => closeMenu(true)} />
        </div>
        <ul className="l">
          <li><a href="#home">Home</a></li>
          <li>
            <button type="button" aria-expanded={subOpen} onClick={() => setSubOpen(!subOpen)}>
              Projects <Chevron size={14} width={1.1} />
            </button>
            <div className={'mm__sub' + (subOpen ? ' open' : '')}>
              {CASES.map((c) => (
                <a key={c.slug} href={'#' + c.slug}>
                  <small>{c.label}</small>
                  {c.title}
                </a>
              ))}
            </div>
          </li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="mm__reach">
          <a href={'mailto:' + EMAIL}>Email</a>
          <a href={LINKEDIN}>LinkedIn</a>
        </div>
      </div>
    </>
  )
}
