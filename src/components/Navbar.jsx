import { Link } from 'react-router-dom'

const loginLinks = [
  ['Admin', '/login/admin'],
  ['Customer', '/login/user'],
  ['Store manager', '/login/store-manager'],
  ['Order manager', '/login/order-manager'],
  ['Inventory manager', '/login/inventory-manager'],
  ['Staff manager', '/login/staff-manager'],
  ['Support agent', '/login/support'],
  ['Worker', '/login/worker'],
  ['Rider', '/login/rider'],
]

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/">Your Designs</Link>
        <nav className="nav-links">
          <Link to="/#collections">Collections</Link>
          <Link to="/#how">How it works</Link>
          <details className="forms-menu">
            <summary>Login forms</summary>
            <div className="forms-list">
              {loginLinks.map(([label, path]) => (
                <Link key={path} to={path}>{label}</Link>
              ))}
            </div>
          </details>
        </nav>
      </div>
    </header>
  )
}
