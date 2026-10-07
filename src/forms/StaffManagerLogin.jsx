import { Link } from 'react-router-dom'

export default function StaffManagerLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Staff workspace</p>
        <h1>Staff manager sign in</h1>
        <p>Coordinate staff access, shifts, and team assignments.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="staff-email">Manager email</label>
          <input id="staff-email" type="email" placeholder="name@example.com" required />
          <label htmlFor="staff-password">Password</label>
          <input id="staff-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
