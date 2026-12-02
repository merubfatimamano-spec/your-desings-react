
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { getApiErrorMessage, loginCustomer, registerCustomer } from '../services/api.js'

const loginSchema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

const registerSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  phone: z.string().trim().min(1, 'Phone number is required').regex(/^[+]?[\d\s()-]{7,20}$/, 'Enter a valid phone number'),
  address: z.string().trim().min(1, 'Address is required'),
  preferredCategory: z.string().min(1, 'Preferred category is required'),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function UserLogin() {
  const navigate = useNavigate()
  const [mode, setMode] = useState(null)
  const [notice, setNotice] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isSignUp = mode === 'signup'

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(isSignUp ? registerSchema : loginSchema),
    shouldUnregister: true,
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  })

  function changeMode(nextMode) {
    setMode(nextMode)
    setNotice('')
    setSubmitError('')
    reset()
  }

  async function submit(data) {
    setNotice('')
    setSubmitError('')
    setIsSubmitting(true)

    try {
      const { data: result } = isSignUp
        ? await registerCustomer(data)
        : await loginCustomer(data)

      setNotice(result.message || (isSignUp ? 'Account created successfully.' : 'Signed in successfully.'))

      if (isSignUp) {
        setMode('signin')
        reset({ email: data.email, password: '' })
      } else {
        // Save JWT token in browser Local Storage
        localStorage.setItem('token', result.token)

        navigate('/login/success', {
          replace: true,
          state: { authenticated: true, role: 'customer', name: result.customer?.name },
        })
      }
    } catch (error) {
      setSubmitError(getApiErrorMessage(error, 'Unable to submit your account details.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>

      <section className="login-card customer-login-card">
        <p className="eyebrow">Customer account</p>

        <div className="customer-auth-tabs" aria-label="Customer account options">
          <button className={isSignUp ? 'customer-auth-tab active' : 'customer-auth-tab'} type="button" aria-pressed={isSignUp} onClick={() => changeMode('signup')}>Sign up</button>
          <button className={!isSignUp ? 'customer-auth-tab active' : 'customer-auth-tab'} type="button" aria-pressed={!isSignUp} onClick={() => changeMode('signin')}>Sign in</button>
        </div>

        {!mode ? (
          <>
            <h1>Welcome, customer</h1>
            <p>Choose an option to continue.</p>
          </>
        ) : (
          <>
            <h1>{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
            <p>{isSignUp ? 'Create an account to start designing and track your orders.' : 'Sign in to manage your designs, orders, and account.'}</p>

            <form onSubmit={handleSubmit(submit)} noValidate>
              {isSignUp && (
                <>
                  <label htmlFor="customer-name">Full name</label>
                  <input id="customer-name" type="text" autoComplete="name" placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'customer-name-error' : undefined} {...register('name')} />
                  {errors.name && <span className="form-error" id="customer-name-error" role="alert">{errors.name.message}</span>}

                  <label htmlFor="customer-phone">Phone number</label>
                  <input id="customer-phone" type="tel" autoComplete="tel" placeholder="Your phone number" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'customer-phone-error' : undefined} {...register('phone')} />
                  {errors.phone && <span className="form-error" id="customer-phone-error" role="alert">{errors.phone.message}</span>}

                  <label htmlFor="customer-address">Address</label>
                  <textarea id="customer-address" rows={3} autoComplete="street-address" placeholder="Your delivery address" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? 'customer-address-error' : undefined} {...register('address')} />
                  {errors.address && <span className="form-error" id="customer-address-error" role="alert">{errors.address.message}</span>}

                  <label htmlFor="customer-category">Preferred category</label>
                  <select id="customer-category" aria-invalid={Boolean(errors.preferredCategory)} aria-describedby={errors.preferredCategory ? 'customer-category-error' : undefined} {...register('preferredCategory')}>
                    <option value="">Choose a category</option>
                    <option value="women">Women Wear</option>
                    <option value="embroidery">Hand Embroidery</option>
                    <option value="men">Men’s Wear</option>
                    <option value="western">Western Wear</option>
                    <option value="bridal">Bridal and Groom</option>
                  </select>
                  {errors.preferredCategory && <span className="form-error" id="customer-category-error" role="alert">{errors.preferredCategory.message}</span>}
                </>
              )}

              <label htmlFor="customer-email">Email address</label>
              <input id="customer-email" type="email" autoComplete="email" placeholder="name@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'customer-email-error' : undefined} {...register('email')} />
              {errors.email && <span className="form-error" id="customer-email-error" role="alert">{errors.email.message}</span>}

              <label htmlFor="customer-password">Password</label>
              <input id="customer-password" type="password" autoComplete={isSignUp ? 'new-password' : 'current-password'} placeholder={isSignUp ? 'Create a password' : 'Enter your password'} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'customer-password-error' : undefined} {...register('password')} />
              {errors.password && <span className="form-error" id="customer-password-error" role="alert">{errors.password.message}</span>}

              {notice && <p className="form-notice" role="status">{notice}</p>}
              {submitError && <p className="form-error" role="alert">{submitError}</p>}

              <button className="login-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Please wait...' : isSignUp ? 'Create account' : 'Sign in'}
              </button>
            </form>
          </>
        )}
      </section>
    </main>
  )
}
