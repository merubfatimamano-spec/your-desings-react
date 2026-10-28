import { Link } from 'react-router-dom'

const forms = [
  ['Admin', '/login/admin'],
  ['Store manager', '/login/store-manager'],
  ['Order manager', '/login/order-manager'],
  ['Inventory manager', '/login/inventory-manager'],
  ['Staff manager', '/login/staff-manager'],
  ['Support agent', '/login/support'],
  ['Rider', '/login/rider'],
]

export default function AdminSite() {
  return (
    <main className="admin-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <nav className="worker-login-nav" aria-label="Admin navigation">
          <Link className="back-link" to="/admin/view">View</Link>
          <Link className="back-link" to="/">Back to home</Link>
        </nav>
      </header>
      <section className="admin-heading container">
        <p className="eyebrow">Administration</p>
        <h1 className="section-title">Admin dashboard</h1>
        <p className="section-copy">Choose a team workspace to open its secure sign-in form.</p>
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
