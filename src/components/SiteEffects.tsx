'use client'
// Runs the site-wide effects: the entrance and the pixel dissolve,
// and sending old "#" addresses (from the first version of the site) to their new pages.
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { CASES, caseHref } from '../data/content'
import { startIntro } from '../effects/intro'
import { resetPixelDissolve, startPixelDissolve } from '../effects/pixelDissolve'
import { pageOf } from './Header'

export function SiteEffects() {
  const path = usePathname()
  const router = useRouter()

  // once per visit
  useEffect(() => {
    startIntro()
    startPixelDissolve()
  }, [])

  // old links like yoursite.com/#about or /#claude-design-program go to the new address
  useEffect(() => {
    if (path !== '/') return
    const h = location.hash.slice(1)
    if (h === 'about' || h === 'contact') router.replace('/' + h)
    else if (CASES.some((c) => c.slug === h)) router.replace(caseHref(h))
  }, [path, router])

  // on every new page: tell the CSS which page this is, and start the dissolve fresh
  useEffect(() => {
    document.body.dataset.page = pageOf(path)
    resetPixelDissolve()
  }, [path])

  return null
}
