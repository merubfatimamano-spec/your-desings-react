import { Link } from 'react-router-dom'

export default function RiderLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Delivery workspace</p>
        <h1>Rider sign in</h1>
        <p>Access your delivery route and assigned orders.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="rider-email">Work email</label>
          <input id="rider-email" type="email" autoComplete="email" placeholder="name@example.com" required />
          <label htmlFor="rider-password">Password</label>
          <input id="rider-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
