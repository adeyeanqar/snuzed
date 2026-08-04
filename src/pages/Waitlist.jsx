import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { TallyEmbed, FoundingDeals, Footer } from '../components.jsx'

export default function Waitlist() {
  useEffect(() => {
    document.body.classList.add('page-white')
    return () => document.body.classList.remove('page-white')
  }, [])

  return (
    <div className="waitlist-page">
      <div className="wrap">
        <nav>
          <Link to="/" className="logo-link">
            <img src={logo} alt="Snuzed" className="logo-img" />
          </Link>
          <Link className="nav-cta" to="/">Back to site</Link>
        </nav>
      </div>

      <div className="wrap waitlist-content">
        <span className="eyebrow">Join the waitlist</span>
        <h2>Get in before the alarm goes off.</h2>
        <TallyEmbed />
      </div>

      <FoundingDeals showFree={false} />
      <Footer />
    </div>
  )
}
