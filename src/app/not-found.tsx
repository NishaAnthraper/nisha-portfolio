// Shown for any address that doesn't exist.
import Link from 'next/link'
import { Arrow } from '../components/Icons'

export default function NotFound() {
  return (
    <div className="wrap contact">
      <span className="label">404</span>
      <h1 className="display">This page isn’t here.</h1>
      <p className="lead">
        <Link className="link" href="/">Back to the home page<Arrow /></Link>
      </p>
    </div>
  )
}
