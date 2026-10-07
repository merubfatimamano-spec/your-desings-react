import { Link } from 'react-router-dom'

export default function StoreManagerLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Store workspace</p>
        <h1>Store manager sign in</h1>
        <p>Manage store operations, orders, and customer activity.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="store-email">Store email</label>
          <input id="store-email" type="email" placeholder="name@example.com" required />
          <label htmlFor="store-password">Password</label>
          <input id="store-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
