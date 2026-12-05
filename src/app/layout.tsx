// The frame around every page: fonts, styles, header, footer.
// In Next.js, app/layout.tsx wraps every page in the app folder.
import type { Metadata } from 'next'
import '@fontsource/eb-garamond/400.css'
import '@fontsource/eb-garamond/500.css'
import '@fontsource/instrument-sans/400.css'
import '@fontsource/instrument-sans/500.css'
import '@fontsource/instrument-sans/600.css'
import '../styles/base.css'
import '../styles/intro.css'
import '../styles/nav.css'
import '../styles/home.css'
import '../styles/case.css'
import '../styles/pages.css'
import '../styles/footer.css'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { SiteEffects } from '../components/SiteEffects'

export const metadata: Metadata = {
  // each page sets its own title; "%s" is replaced by it
  title: { default: 'Nisha Anthraper', template: '%s · Nisha Anthraper' },
  description:
    'Nisha Anthraper leads UX for AI products: research, design, design systems and the agentic workflows that take work from discovery to code.',
  icons: { icon: '/favicon.svg' },
}

// The entrance plays once per browser session. This runs before the page paints,
// so the red screen shows from the first frame instead of flashing the page first.
const introScript = `try{if(!sessionStorage.getItem("na-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!navigator.webdriver)document.documentElement.setAttribute("data-intro","");sessionStorage.setItem("na-intro","1")}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // the script above adds an attribute to <html>, so React is told not to warn about it
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      {/* SiteEffects marks <body> with the current page (data-page), so React is told not to warn about it */}
      <body suppressHydrationWarning>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  )
}
