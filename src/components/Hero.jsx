import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-slides" aria-hidden="true">
        <div className="hero-slide hero-slide-one" />
        <div className="hero-slide hero-slide-two" />
        <div className="hero-slide hero-slide-three" />
      </div>
      <div className="container hero-inner">
        <h1>You decide what to wear and how it looks.</h1>
        <p>
          Choose the category and fabric, design every detail yourself, then pick the
          worker who will make it. Bridal, groom, eastern, western and more.
        </p>
        <div className="hero-actions">
          <Link to="/login/user" className="btn btn-ruby">Start designing</Link>
          <Link to="/#collections" className="btn btn-outline">Browse collections</Link>
        </div>
      </div>
    </section>
  )
}
