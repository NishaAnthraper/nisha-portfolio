'use client'
// Contact: one heading, four ways to reach Nisha.
import { useRef, useState } from 'react'
import { Check, CircleAlert, Copy } from 'lucide-react'
import { useEnter } from '../lib/hooks'
import { EMAIL, LINKEDIN, MEDIUM } from '../data/content'

export function ContactView() {
  const root = useRef<HTMLDivElement>(null)
  useEnter(root)
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
    setTimeout(() => setCopy('idle'), 2000)
  }
  const CopyIcon = { idle: Copy, copied: Check, failed: CircleAlert }[copy]
  const copyLabel = { idle: 'Copy email address', copied: 'Copied', failed: 'Select to copy' }[copy]

  return (
    <div className="wrap contact" ref={root}>
      <span className="label">Contact</span>
      <h1 className="display" data-bits data-enter>Let’s talk.</h1>
      <p className="lead" data-enter>Open to UX leadership conversations. Email is the fastest way to reach me.</p>
      <div className="reach" data-enter>
        <div className="rh"><span className="label">Reach me</span></div>
        <div className="rw">
          <span className="slabel">Email</span>
          <div>
            <p className="title">
              <a href={'mailto:' + EMAIL}>{EMAIL}</a>
              <button className="copy" type="button" onClick={copyEmail} aria-label={copyLabel} title={copyLabel}>
                <CopyIcon size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <span className="sr-only" role="status">{copy === 'idle' ? '' : copyLabel}</span>
            </p>
            <p>Replies come from this address.</p>
          </div>
        </div>
        <div className="rw">
          <span className="slabel">LinkedIn</span>
          <div>
            <p className="title"><a href={LINKEDIN}>/in/nishatanthraper</a></p>
            <p>Messages and connections.</p>
          </div>
        </div>
        <div className="rw">
          <span className="slabel">Medium</span>
          <div>
            <p className="title"><a href={MEDIUM}>@nishatanthraper</a></p>
            <p>Writing on research and UX leadership.</p>
          </div>
        </div>
        <div className="rw">
          <span className="slabel">Location</span>
          <div>
            <p className="title">United States</p>
            <p>Eastern time.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
