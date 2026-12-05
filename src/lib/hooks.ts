'use client'
// Small React hooks: the scroll-in entrance, and choices remembered in this browser.
import { useEffect, useSyncExternalStore, type RefObject } from 'react'
import { reduce } from './motion'

/**
 * Elements marked data-enter inside root fade up as they scroll into view, one after another.
 * Runs again whenever a key in deps changes (a new tab, say).
 *
 * It only looks inside its own component (root), never the whole page: an effect runs once
 * React has taken over that component's HTML, so this never touches HTML React hasn't
 * reached yet. Touching it would cause a "hydration mismatch" error.
 */
export function useEnter(root: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    if (!root.current) return
    const els = [...root.current.querySelectorAll<HTMLElement>('[data-enter]:not(.in)')]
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

// Every useStored hook listens here, so a change re-renders the components that read it.
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
const memory = new Map<string, string>() // used when the browser blocks localStorage
const read = (key: string) => {
  if (memory.has(key)) return memory.get(key)!
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/**
 * A value remembered in this browser (localStorage), such as the last tab chosen.
 * The server has no localStorage, so it renders the fallback; the browser then
 * switches to the saved value without a hydration error.
 */
export function useStored<T extends string>(key: string, fallback: T): [T, (v: T) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => (read(key) as T | null) ?? fallback,
    () => fallback,
  )
  const set = (v: T) => {
    memory.set(key, v)
    try {
      localStorage.setItem(key, v)
    } catch {
      /* private mode: the choice lasts only for this visit */
    }
    listeners.forEach((fn) => fn())
  }
  return [value, set]
}
