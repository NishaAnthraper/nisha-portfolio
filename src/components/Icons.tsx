// Line icons for tabs and steps, and the red star used in the nav.
import { STAR } from '../lib/star'

export type IconName = 'lead' | 'ai' | 'res' | 'in' | 'split' | 'match' | 'build' | 'hand' | 'grid'

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2 } as const

export function Icon({ name }: { name: IconName }) {
  switch (name) {
    case 'lead':
      return (
        <svg viewBox="0 0 16 16" {...line} aria-hidden="true">
          <circle cx="5.5" cy="5" r="2.2" />
          <circle cx="11" cy="5.5" r="1.8" />
          <path d="M1.5 13c.5-2.6 2-3.8 4-3.8s3.5 1.2 4 3.8M10 9.4c2 0 3.6 1 4 3.6" />
        </svg>
      )
    case 'ai':
      return (
        <svg viewBox="0 0 16 16" {...line} aria-hidden="true">
          <path d="M8 1.5C8.6 6 10 7.4 14.5 8 10 8.6 8.6 10 8 14.5 7.4 10 6 8.6 1.5 8 6 7.4 7.4 6 8 1.5z" />
        </svg>
      )
    case 'res':
      return (
        <svg viewBox="0 0 16 16" {...line} aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.4 10.4L14 14" />
        </svg>
      )
    case 'in':
      return (
        <svg viewBox="0 0 20 20" {...line} aria-hidden="true">
          <path d="M2 10h11M9 6l4 4-4 4M17 3v14" />
        </svg>
      )
    case 'split':
      return (
        <svg viewBox="0 0 20 20" {...line} aria-hidden="true">
          <path d="M2 10h5l4-6h7M7 10h11M7 10l4 6h7" />
        </svg>
      )
    case 'match':
      return (
        <svg viewBox="0 0 20 20" {...line} aria-hidden="true">
          <circle cx="7" cy="10" r="4" />
          <circle cx="13" cy="10" r="4" />
        </svg>
      )
    case 'build':
      return (
        <svg viewBox="0 0 20 20" {...line} aria-hidden="true">
          <rect x="2.5" y="3.5" width="15" height="13" />
          <path d="M5 13l3.5-3.5 2.5 2.5 3.5-4.5" />
        </svg>
      )
    case 'hand':
      return (
        <svg viewBox="0 0 20 20" {...line} aria-hidden="true">
          <path d="M3 11h4l2 2h8M3 7h13M12 4l4 3-4 3" />
        </svg>
      )
    case 'grid':
      return (
        <svg viewBox="0 0 16 16" {...line} aria-hidden="true">
          <rect x="2" y="2" width="5" height="5" />
          <rect x="9" y="2" width="5" height="5" />
          <rect x="2" y="9" width="5" height="5" />
          <rect x="9" y="9" width="5" height="5" />
        </svg>
      )
  }
}

export function RedStar() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path fill="#ca0606" d={STAR} />
    </svg>
  )
}

export function Chevron({ size, width = 1.3 }: { size?: number; width?: number }) {
  return (
    <svg className={size ? undefined : 'chev'} width={size} height={size} viewBox="0 0 10 10" aria-hidden="true">
      <path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth={width} />
    </svg>
  )
}
