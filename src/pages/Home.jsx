import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import emojiWink from '../assets/emoji2.png'   // black wink — lives on yellow
import emojiSmile from '../assets/emoji1.png'  // white smile — lives on black
import emojiFace from '../assets/emoji3.png'   // white face — lives on black
import { OversleepCounter, Floater, FoundingDeals, Footer } from '../components.jsx'

export default function Home() {
  return (
    <>
      {/* ─────────── NAV ─────────── */}
      <div className="wrap">
        <nav>
          <a href="#top" className="logo-link">
            <img src={logo} alt="Snuzed" className="logo-img" />
          </a>
          <Link className="nav-cta" to="/waitlist">Join the waitlist</Link>
        </nav>
      </div>

      {/* ─────────── HERO ─────────── */}
      <header className="hero" id="top">
        <Floater src={emojiWink} className="f-hero-1" />
        <Floater src={emojiWink} className="f-hero-2" />
        <div className="wrap">
          <h1>
            Your <span className="strike">snooze</span> button just got expensive.
          </h1>
          <p className="sub">
            The alarm that charges you $1 for every second you oversleep — and puts
            every cent into your own savings. Wake up on time, or wake up richer.
            You can&rsquo;t lose.
          </p>

          <OversleepCounter />

          <div className="cta-row">
            <Link className="btn btn-primary" to="/waitlist">Join the free waitlist</Link>
            <a className="btn btn-ghost" href="#pricing">See founding deals ↓</a>
          </div>
          <p className="micro">Early access opening soon. No spam, ever.</p>
        </div>
      </header>

      {/* ─────────── HOW IT WORKS ─────────── */}
      <section className="section-black relative">
        <Floater src={emojiSmile} className="f-black-1" />
        <div className="wrap">
          <span className="eyebrow">How it works</span>
          <h2>Three steps. Zero mercy.</h2>
          <div className="steps">
            <div className="step">
              <span className="tag">Step 1</span>
              <h3>Set your stakes</h3>
              <p>
                Connect your card, pick your grace window (3–5 seconds), and set
                your daily cap. You&rsquo;re in control of how much your sleep can
                cost you.
              </p>
            </div>
            <div className="step">
              <span className="tag">Step 2</span>
              <h3>Wake up — or pay up</h3>
              <p>
                Alarm rings. Beat the buzzer: free. Every second late:{' '}
                <span className="price-hit">$1</span>. Snooze:{' '}
                <span className="price-hit">$5</span>. Your half-asleep brain
                suddenly does math very, very fast.
              </p>
            </div>
            <div className="step">
              <span className="tag">Step 3</span>
              <h3>Your laziness becomes your savings</h3>
              <p>
                Every penalty lands in your locked savings wallet — your money,
                not ours. Withdraw once a month and watch your worst habit fund
                your best life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── OBJECTIONS ─────────── */}
      <section className="relative">
        <Floater src={emojiWink} className="f-yellow-1" />
        <div className="wrap">
          <span className="eyebrow">Fair questions</span>
          <h2>&ldquo;Wait — you&rsquo;re charging me for sleeping?&rdquo;</h2>
          <div className="faq">
            <details open>
              <summary>So you&rsquo;re just taking my money?</summary>
              <p>
                No. Every dollar stays yours, locked in your personal savings
                wallet, withdrawable monthly. We only make money from small
                service fees — not from your snoozing. We <em>want</em> you to
                wake up on time.
              </p>
            </details>
            <details>
              <summary>What if my phone dies or the app glitches?</summary>
              <p>
                Fair charges only. Verified technical failures are always
                refunded, and your daily cap means one bad morning can never
                spiral.
              </p>
            </details>
            <details>
              <summary>Why would I do this to myself?</summary>
              <p>
                Because everything free has already failed you. Five alarms,
                phone across the room, &ldquo;tomorrow I&rsquo;ll be
                different&rdquo; — you&rsquo;ve tried it all. Real stakes work.
                Science calls it a commitment device. We call it the last alarm
                app you&rsquo;ll ever need.
              </p>
            </details>
          </div>
        </div>
      </section>

      <div className="trust">
        Payments handled by trusted processors · Bank-level encryption · Your
        money never touches our hands
      </div>

      {/* ─────────── PRICING ─────────── */}
      <FoundingDeals decoration={<Floater src={emojiFace} className="f-black-2" />} />

      {/* ─────────── FOOTER ─────────── */}
      <Footer />
    </>
  )
}
