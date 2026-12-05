// Small React hooks: the hash router, the scroll-in entrance, and saved preferences.
import { useEffect, useState } from 'react'
import { reduce } from './motion'

/**
 * The page lives in the address after "#": #home, #about, #contact, or a case's slug.
 * Hash routes work on any static host (GitHub Pages, Vercel) with no server setup.
 */
export function useHash() {
  const read = () => (location.hash || '#home').slice(1)
  const [hash, setHash] = useState(read)
  useEffect(() => {
    const on = () => setHash(read())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return hash
}

/**
 * Elements marked data-enter fade up as they scroll into view, one after another.
 * Runs again whenever a key in deps changes (a new page, a new tab).
 */
export function useEnter(deps: unknown[]) {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-enter]:not(.in)')]
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (!en.isIntersecting) return
          const el = en.target as HTMLElement
          const sib = [...(el.parentElement?.children ?? [])].filter((x) => x.hasAttribute('data-enter'))
          if (!el.closest('.fx')) el.style.transitionDelay = Math.max(0, sib.indexOf(el)) * 120 + 'ms'
          el.classList.add('in')
          io.unobserve(el)
        }),
      { threshold: 0.12 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** A value remembered in this browser (localStorage), such as the last tab chosen. */
export function useStored<T extends string>(key: string, fallback: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      return (localStorage.getItem(key) as T | null) ?? fallback
    } catch {
      return fallback
    }
  })
  const set = (v: T) => {
    setValue(v)
    try {
      localStorage.setItem(key, v)
    } catch {
      /* private mode: keep it for this visit only */
    }
  }
  return [value, set]
}
