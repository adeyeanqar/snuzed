import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export const TALLY_FORM_ID = '81Ye6z'

// ─────────────────────────────────────────────────────────────
// REPLACE THESE LINKS BEFORE DEPLOYING
// ─────────────────────────────────────────────────────────────
export const LINKS = {
  gumroad5: 'https://megamind42.gumroad.com/l/srddmo?wanted=true',
  gumroad29: 'https://megamind42.gumroad.com/l/cuaqk?wanted=true',
}

// ── Embedded Tally waitlist form ──────────────────────────────
export function TallyEmbed() {
  useEffect(() => {
    const scriptSrc = 'https://tally.so/widgets/embed.js'
    const loadEmbeds = () => {
      if (typeof window.Tally !== 'undefined') {
        window.Tally.loadEmbeds()
      } else {
        document.querySelectorAll('iframe[data-tally-src]:not([src])').forEach(el => {
          el.src = el.dataset.tallySrc
        })
      }
    }
    if (typeof window.Tally !== 'undefined') {
      loadEmbeds()
      return
    }
    const existing = document.querySelector(`script[src="${scriptSrc}"]`)
    if (existing) {
      existing.addEventListener('load', loadEmbeds)
      return () => existing.removeEventListener('load', loadEmbeds)
    }
    const script = document.createElement('script')
    script.src = scriptSrc
    script.onload = loadEmbeds
    script.onerror = loadEmbeds
    document.body.appendChild(script)
  }, [])

  return (
    <iframe
      data-tally-src={`https://tally.so/embed/${TALLY_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1`}
      loading="lazy"
      width="100%"
      height="2000"
      frameBorder="0"
      marginHeight="0"
      marginWidth="0"
      title="Alarm Savings App"
    />
  )
}

// ── Signature hero widget: the oversleep counter ─────────────
export function OversleepCounter() {
  const [total, setTotal] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [started, setStarted] = useState(false)
  const [reduced, setReduced] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      setReduced(true)
      setTotal(7)
      return
    }
    const delay = setTimeout(() => setStarted(true), 900)
    return () => clearTimeout(delay)
  }, [])

  useEffect(() => {
    if (!started || stopped) return
    timerRef.current = setInterval(() => {
      setTotal(t => +(t + 0.25).toFixed(2)) // $1/second in 4 ticks
    }, 250)
    return () => clearInterval(timerRef.current)
  }, [started, stopped])

  const handleClick = () => {
    if (stopped) {
      setTotal(0)
      setStopped(false)
      setStarted(true)
      return
    }
    clearInterval(timerRef.current)
    setStopped(true)
  }

  const bleeding = total >= 1
  let sub
  if (reduced) {
    sub = 'Seven seconds late = $7 into your savings. That’s the whole idea.'
  } else if (!stopped) {
    sub = 'Every second costs you $1. Stop it. Now.'
  } else if (total <= 0.5) {
    sub = 'Lightning reflexes. You’d never pay a cent.'
  } else {
    sub = `That oversleep would’ve moved $${total.toFixed(2)} into your savings. See how this works?`
  }

  return (
    <div className="counter-card">
      <div className="counter-label">{stopped ? 'Alarm stopped' : 'Your alarm is ringing'}</div>
      <div className={`counter-amount ${bleeding ? 'bleeding' : ''}`}>${total.toFixed(2)}</div>
      <div className="counter-sub">{sub}</div>
      {!reduced && (
        <button
          type="button"
          className={`stop-btn ${!stopped ? 'ringing' : ''}`}
          onClick={handleClick}
        >
          {stopped ? 'RING IT AGAIN' : 'STOP ALARM'}
        </button>
      )}
      <div className="counter-note">This is how every Snuzed morning feels. Terrifyingly effective.</div>
    </div>
  )
}

// ── Floating emoji decoration ────────────────────────────────
export function Floater({ src, className, alt = '' }) {
  return <img src={src} alt={alt} aria-hidden="true" className={`floater ${className}`} />
}

// ── Founding deals pricing section ────────────────────────────
export function FoundingDeals({ showFree = true, decoration = null }) {
  return (
    <section className="section-black relative" id="pricing">
      {decoration}
      <div className="wrap">
        <span className="eyebrow">Founding deals</span>
        <h2>Get in before the alarm goes off.</h2>
        <div className="doors">
          {showFree && (
            <div className="door">
              <h3>Free waitlist</h3>
              <div className="price">$0</div>
              <ul>
                <li>Early access notification</li>
                <li>Launch updates</li>
                <li>That&rsquo;s it. It&rsquo;s free.</li>
              </ul>
              <Link className="btn btn-primary" to="/waitlist">Join free</Link>
            </div>
          )}

          <div className="door">
            <h3>Founding Member</h3>
            <div className="price">
              $5 <span>one-time · refundable</span>
            </div>
            <ul>
              <li>Lifetime reduced fees</li>
              <li>First access at launch</li>
              <li>A vote on features</li>
              <li>Fully refunded anytime you ask</li>
            </ul>
            <a className="btn btn-primary" href={LINKS.gumroad5}>
              Become a founding member
            </a>
          </div>

          <div className="door hot">
            <span className="badge">Only 100 spots</span>
            <h3>Lifetime Founding Deal</h3>
            <div className="price">
              $29 <span>one-time · final</span>
            </div>
            <ul>
              <li><strong>Zero service fees. Forever.</strong></li>
              <li>First access at launch</li>
              <li>Founding badge in-app</li>
              <li>A vote on features</li>
            </ul>
            <a className="btn" href={LINKS.gumroad29}>Claim a lifetime spot</a>
          </div>
        </div>
        <p className="fineprint">
          Pre-launch offer. The $5 Founding Member tier is refundable anytime
          on request — just reply to your receipt. The $29 Lifetime tier is
          final and grants zero service fees for life when Snuzed launches.
          Snuzed is currently in development; founding purchases fund the
          build and lock in your perks.
        </p>
      </div>
    </section>
  )
}

// ── Site footer ────────────────────────────────────────────────
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p className="display">Still scrolling? That&rsquo;s basically snoozing.</p>
        <Link className="btn" to="/waitlist">Join the waitlist</Link>
        <div className="foot-meta">
          <span>© 2026 Snuzed · Don&rsquo;t get Snuzed.</span>
          <span>
            <a href="mailto:hello@getsnuzed.com">hello@getsnuzed.com</a> ·{' '}
            <Link to="/waitlist">Take the 3-min survey</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
