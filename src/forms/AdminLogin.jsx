import { Link } from 'react-router-dom'

export default function AdminLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Administrator access</p>
        <h1>Admin sign in</h1>
        <p>Sign in to manage platform operations and access reports.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="admin-id">Admin ID</label>
          <input id="admin-id" type="text" placeholder="Enter your admin ID" required />
          <label htmlFor="admin-email">Admin email</label>
          <input id="admin-email" type="email" placeholder="name@example.com" required />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
