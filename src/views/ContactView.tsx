'use client'
// Contact: one heading, four ways to reach Nisha.
import { useRef, useState } from 'react'
import { useEnter } from '../lib/hooks'
import { EMAIL, LINKEDIN, MEDIUM } from '../data/content'

export function ContactView() {
  const root = useRef<HTMLDivElement>(null)
  useEnter(root)
  const [copy, setCopy] = useState('Copy')
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopy('Copied')
    } catch {
      setCopy('Select to copy')
    }
    setTimeout(() => setCopy('Copy'), 2000)
  }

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
              <button className="copy" type="button" onClick={copyEmail}>{copy}</button>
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
