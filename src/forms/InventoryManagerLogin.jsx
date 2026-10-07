import { Link } from 'react-router-dom'

export default function InventoryManagerLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Inventory workspace</p>
        <h1>Inventory manager sign in</h1>
        <p>Review stock levels, materials, and inventory movements.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="inventory-email">Work email</label>
          <input id="inventory-email" type="email" placeholder="name@example.com" required />
          <label htmlFor="inventory-password">Password</label>
          <input id="inventory-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
