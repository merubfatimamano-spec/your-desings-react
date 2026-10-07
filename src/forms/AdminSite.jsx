import { Link } from 'react-router-dom'

const forms = [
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

export default function AdminSite() {
  return (
    <main className="admin-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="admin-heading container">
        <p className="eyebrow">Administration</p>
        <h1 className="section-title">Available forms</h1>
        <p className="section-copy">Choose a form to open its sign-in page.</p>
      </section>
      <nav className="container admin-forms" aria-label="Available forms">
        {forms.map(([label, path]) => (
          <Link className="admin-form-link" key={path} to={path}>
            <span>{label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </nav>
    </main>
  )
}
