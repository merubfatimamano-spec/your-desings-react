import { useState } from 'react'

export default function Navbar({ onPortal }) {
  const [open, setOpen] = useState(false)
  const links = [
    ['Collections', '#collections'],
    ['Design Studio', '#studio'],
    ['How it works', '#how'],
  ]
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a className="brand" href="#top">Your Designs</a>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '\u2715' : '\u2630'}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <button className="nav-workspace" onClick={() => { setOpen(false); onPortal() }}>Workspace</button>
          <a className="btn btn-gold" href="#studio" onClick={() => setOpen(false)}>Start designing</a>
        </nav>
      </div>
    </header>
  )
}
