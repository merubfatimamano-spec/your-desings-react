import { Link } from 'react-router-dom'

export default function OrderManagerLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Order workspace</p>
        <h1>Order manager sign in</h1>
        <p>Track incoming orders and coordinate fulfillment.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="order-email">Work email</label>
          <input id="order-email" type="email" placeholder="name@example.com" required />
          <label htmlFor="order-password">Password</label>
          <input id="order-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
