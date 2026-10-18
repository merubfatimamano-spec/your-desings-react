import { Link } from 'react-router-dom'

export default function WorkerLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Worker workspace</p>
        <h1>Worker sign in</h1>
        <p>View your assignments, work orders, and schedule.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="worker-email">Work email</label>
          <input id="worker-email" type="email" autoComplete="email" placeholder="name@example.com" required />
          <label htmlFor="worker-password">Password</label>
          <input id="worker-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
