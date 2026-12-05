import type { ReactNode } from 'react'

/** Copy still to write: shown with a dashed underline. Search for <Ph> to find every gap. */
export function Ph({ children }: { children: ReactNode }) {
  return <span className="ph">{children}</span>
}

/** "Label · Domain · Year", the line above every case title. */
export function Meta({ label, domain, year }: { label: string; domain: string; year: string }) {
  return (
    <p className="meta">
      <b>{label}</b>
      <i>·</i>
      <span>{domain}</span>
      <i>·</i>
      <b>{year}</b>
    </p>
  )
}
