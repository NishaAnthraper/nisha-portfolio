// The whole site: header, the current page, footer. The page comes from the address after "#".
import { useEffect, useLayoutEffect, useRef } from 'react'
import { CASES } from './data/content'
import { Header, type PageKey } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { CasePage } from './pages/CasePage'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { useEnter, useHash } from './lib/hooks'
import { startPixelDissolve, resetPixelDissolve } from './effects/pixelDissolve'
import { startIntro } from './effects/intro'

export default function App() {
  const hash = useHash()
  const main = useRef<HTMLElement>(null)

  const caseItem = CASES.find((x) => x.slug === hash)
  const page: PageKey = caseItem ? 'case' : hash === 'about' ? 'about' : hash === 'contact' ? 'contact' : 'home'

  // effects that run once for the whole visit
  useEffect(() => {
    startIntro()
    startPixelDissolve()
  }, [])

  // on every new page: title, scroll position, and a clean slate for the pixel dissolve
  useLayoutEffect(() => {
    document.title = caseItem ? caseItem.title + ' · Nisha Anthraper' : page === 'about' ? 'About · Nisha Anthraper' : page === 'contact' ? 'Contact · Nisha Anthraper' : 'Nisha Anthraper'
    document.body.dataset.page = page
    resetPixelDissolve()
    if (hash === 'work') requestAnimationFrame(() => document.getElementById('work')?.scrollIntoView())
    else scrollTo(0, 0)
    // page and caseItem come from hash, so hash is the only thing to watch
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  useEnter([hash])

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
          main.current?.scrollIntoView()
        }}
      >
        Skip to content
      </a>
      <Header page={page} hash={hash} />
      <main id="main" tabIndex={-1} ref={main}>
        {page === 'case' && caseItem ? (
          <CasePage c={caseItem} key={caseItem.slug} />
        ) : page === 'about' ? (
          <About />
        ) : page === 'contact' ? (
          <Contact />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
    </>
  )
}
