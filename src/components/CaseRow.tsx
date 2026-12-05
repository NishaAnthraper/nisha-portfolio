// One case in the home page's list: meta line, title, one-line card and a schematic.
import Link from 'next/link'
import { caseHref, isCase, type Case, type Extra } from '../data/content'
import { Arrow } from './Icons'
import { Meta, Ph } from './Ph'
import { Thumb } from './Thumb'

export function CaseRow({ c }: { c: Case | Extra }) {
  if (!isCase(c) && c.ph) {
    return (
      <article className="case-row">
        <div className="case-row__text">
          <Meta {...c} />
          <h2 className="title"><Ph>Add: a BMS AI product case</Ph></h2>
          <p><Ph>The problem you reframed, your role, and one outcome. Redraw screens with placeholder data.</Ph></p>
        </div>
        <div className="case-row__thumb">
          <Thumb name="ph" />
        </div>
      </article>
    )
  }
  return (
    <article className="case-row">
      <div className="case-row__text">
        <Meta {...c} />
        <h2 className="title">{isCase(c) ? <Link href={caseHref(c.slug)}>{c.title}</Link> : c.title}</h2>
        <p>{c.card}</p>
        <p className="case-row__more">
          {isCase(c) ? (
            <>
              <span>{c.read} read</span>
              <span aria-hidden="true">·</span>
              <span className="cta" aria-hidden="true">Read the case<Arrow /></span>
            </>
          ) : (
            <span>Case in progress</span>
          )}
        </p>
      </div>
      <div className="case-row__thumb" aria-hidden="true">
        <Thumb name={c.thumb} />
      </div>
    </article>
  )
}
