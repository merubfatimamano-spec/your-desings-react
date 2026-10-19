import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/">Your Designs</Link>
        <nav className="nav-links">
          <Link to="/#collections">Collections</Link>
          <Link to="/#how">How it works</Link>
          <Link to="/customer">Customer</Link>
          <Link to="/login/worker">Worker</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  )
}
