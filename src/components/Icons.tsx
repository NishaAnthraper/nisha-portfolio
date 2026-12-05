// Lucide icons for tabs, steps and links, and the red star used in the nav.
import {
  ArrowRight, ArrowRightToLine, ArrowUpRight, Blend, ChartLine, ChevronDown, Forward,
  LayoutGrid, Search, Sparkle, Split, Users,
} from 'lucide-react'
import { STAR } from '../lib/star'

const icons = {
  lead: Users,
  ai: Sparkle,
  res: Search,
  in: ArrowRightToLine,
  split: Split,
  match: Blend,
  build: ChartLine,
  hand: Forward,
  grid: LayoutGrid,
}

export type IconName = keyof typeof icons

export function Icon({ name }: { name: IconName }) {
  const Glyph = icons[name]
  return <Glyph strokeWidth={1.5} aria-hidden="true" />
}

// The arrow after a link: right for pages here, up and right for other sites.
export function Arrow({ out }: { out?: boolean }) {
  const Glyph = out ? ArrowUpRight : ArrowRight
  return <Glyph className="arrow" strokeWidth={1.5} aria-hidden="true" />
}

export function RedStar() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path fill="#ca0606" d={STAR} />
    </svg>
  )
}

export function Chevron({ size }: { size?: number }) {
  return <ChevronDown className={size ? undefined : 'chev'} size={size} strokeWidth={2} aria-hidden="true" />
}
