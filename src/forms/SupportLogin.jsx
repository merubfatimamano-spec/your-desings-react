import { Link } from 'react-router-dom'

export default function SupportLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Support workspace</p>
        <h1>Support agent sign in</h1>
        <p>Access customer requests and support conversations.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="support-email">Work email</label>
          <input id="support-email" type="email" placeholder="name@example.com" required />
          <label htmlFor="support-password">Password</label>
          <input id="support-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
