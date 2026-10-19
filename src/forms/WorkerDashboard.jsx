import { Link, useLocation } from 'react-router-dom'
import AddProduct from './AddProduct.jsx'

export default function WorkerDashboard() {
  const { state } = useLocation()
  const workerId = state?.workerId

  return (
    <main className="worker-dashboard-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <div className="worker-dashboard-nav">
          {workerId && <span>Worker ID: {workerId}</span>}
          <a className="worker-nav-link" href="#add-product">Add product</a>
          <Link className="back-link" to="/login/worker">Sign out</Link>
        </div>
      </header>
      <section className="worker-dashboard-heading container">
        <p className="eyebrow">Worker workspace</p>
        <h1 className="section-title">Product dashboard</h1>
        <p className="section-copy">Add a product to share your work with the Your Designs team.</p>
      </section>
      <div className="worker-dashboard-content">
        <AddProduct embedded />
      </div>
    </main>
  )
}
