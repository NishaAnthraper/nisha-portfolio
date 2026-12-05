// A case study, at /work/<slug>. [slug] in the folder name means this one file
// serves every case; generateStaticParams lists them so each is built ahead of time.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { CASES } from '../../../data/content'
import { CaseView } from '../../../views/CaseView'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const c = CASES.find((x) => x.slug === slug)
  return c ? { title: c.title, description: c.summary } : {}
}

// The address (params) is read inside <Suspense>, so Next.js can prepare one shared
// page frame ahead of a click and fill in the case straight after.
// Every case is still built in full ahead of time, so a first visit gets the whole page at once.
export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<article className="wrap" style={{ minHeight: '100vh' }} />}>
      <Case params={params} />
    </Suspense>
  )
}

async function Case({ params }: Props) {
  const { slug } = await params
  if (!CASES.some((c) => c.slug === slug)) notFound()
  return <CaseView slug={slug} />
}
