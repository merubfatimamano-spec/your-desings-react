import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function UserLogin() {
  const [mode, setMode] = useState(null)
  const isSignUp = mode === 'signup'

  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card">
        <p className="eyebrow">Customer account</p>
        <div className="customer-auth-tabs" aria-label="Customer account options">
          <button
            className={isSignUp ? 'customer-auth-tab active' : 'customer-auth-tab'}
            type="button"
            aria-pressed={isSignUp}
            onClick={() => setMode('signup')}
          >
            Sign up
          </button>
          <button
            className={!isSignUp ? 'customer-auth-tab active' : 'customer-auth-tab'}
            type="button"
            aria-pressed={!isSignUp}
            onClick={() => setMode('signin')}
          >
            Sign in
          </button>
        </div>
        {!mode ? (
          <>
            <h1>Welcome, customer</h1>
            <p>Choose an option to continue.</p>
          </>
        ) : (
          <>
            <h1>{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
            <p>
              {isSignUp
                ? 'Create an account to start designing and track your orders.'
                : 'Sign in to manage your designs, orders, and account.'}
            </p>
            <form onSubmit={(event) => event.preventDefault()}>
              {isSignUp && (
                <>
                  <label htmlFor="customer-name">Full name</label>
                  <input id="customer-name" type="text" autoComplete="name" placeholder="Your name" required />
                  <label htmlFor="customer-phone">Phone number</label>
                  <input id="customer-phone" type="tel" autoComplete="tel" placeholder="Your phone number" required />
                </>
              )}
              <label htmlFor="customer-email">Email address</label>
              <input id="customer-email" type="email" autoComplete="email" placeholder="name@example.com" required />
              <label htmlFor="customer-password">Password</label>
              <input
                id="customer-password"
                type="password"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                placeholder={isSignUp ? 'Create a password' : 'Enter your password'}
                required
              />
              <button className="login-submit" type="submit">{isSignUp ? 'Create account' : 'Sign in'}</button>
            </form>
          </>
        )}
      </section>
    </main>
  )
}
