import { Link } from 'react-router-dom'

export default function UserLogin() {
  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Your account</p>
        <h1>Customer sign in</h1>
        <p>Sign in to manage your designs, orders, and account.</p>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="user-email">Email address</label>
          <input id="user-email" type="email" placeholder="name@example.com" required />
          <label htmlFor="user-password">Password</label>
          <input id="user-password" type="password" placeholder="Enter your password" required />
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
