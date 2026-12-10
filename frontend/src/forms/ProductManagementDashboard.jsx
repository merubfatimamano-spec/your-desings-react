import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { UserContext } from '../contexts/UserContext.jsx'

const productOptions = [
  ['Add Product', '/worker/add-product'],
  ['Delete Product', '/worker/delete-product'],
  ['Update Product', '/worker/update-product'],
]

export default function ProductManagementDashboard() {
  const { signOut, user } = useContext(UserContext)
  const workerId = user?.workerId

  return (
    <main className="worker-dashboard-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <div className="worker-dashboard-nav">
          {workerId && <span>Worker ID: {workerId}</span>}
          <Link className="back-link" to="/login/worker" onClick={signOut}>Sign out</Link>
        </div>
      </header>
      <section className="worker-dashboard-heading container">
        <p className="eyebrow">Welcome Worker, {user?.name}!</p>
        <h1 className="section-title">Product dashboard</h1>
        <p className="section-copy">Choose a product management option.</p>
      </section>
      <nav className="container admin-forms" aria-label="Product management options">
        {productOptions.map(([label, path]) => (
          <Link className="admin-form-link" key={path} to={path} state={workerId ? { workerId } : undefined}>
            <span>{label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </nav>
    </main>
  )
}
