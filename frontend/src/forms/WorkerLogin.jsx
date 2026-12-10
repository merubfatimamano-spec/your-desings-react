
import { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { getApiErrorMessage, loginWorker, registerWorker } from '../services/api.js'
import { UserContext } from '../contexts/UserContext.jsx'

const categories = ['Tailoring', 'Embroidery', 'Design', 'Other']

const loginSchema = z.object({
  workerId: z.string().trim().min(1, 'Worker ID is required'),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  category: z.string().min(1, 'Category is required'),
  password: z.string().min(1, 'Password is required'),
})

const registerSchema = z.object({
  workerId: z.string().trim().min(1, 'Worker ID is required'),
  name: z.string().trim().min(1, 'Name is required'),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  phone: z.string().trim().min(1, 'Phone number is required').regex(/^[+]?[\d\s()-]{7,20}$/, 'Enter a valid phone number'),
  address: z.string().trim().min(1, 'Address is required'),
  category: z.string().min(1, 'Category is required'),
  experience: z.string().min(1, 'Experience is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

function Field({ id, label, error, children }) {
  return (
    <div className="worker-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className="form-error" id={`${id}-error`} role="alert">{error.message}</span>}
    </div>
  )
}

export default function WorkerLogin() {
  const { signIn } = useContext(UserContext)
  const [mode, setMode] = useState('login')
  const [notice, setNotice] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const isRegister = mode === 'register'
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(isRegister ? registerSchema : loginSchema),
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
    if (isRegister) {
      setIsSubmitting(true)
      try {
        const { data: result } = await registerWorker(data)
        setNotice(result.message || 'Worker profile created successfully.')
        reset()
      } catch (error) {
        setSubmitError(getApiErrorMessage(error, 'Unable to create worker profile.'))
      } finally {
        setIsSubmitting(false)
      }
      return
    }
    setIsSubmitting(true)
    try {
      const { data: result } = await loginWorker(data)

      signIn({
        name: result.worker.name,
        role: 'worker',
        workerId: result.worker.workerId,
      }, result.token)

      navigate('/login/success', {
        replace: true,
        state: { role: 'worker' },
      })
    } catch (error) {
      setSubmitError(getApiErrorMessage(error, 'Unable to sign in.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="worker-auth-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <nav className="worker-login-nav" aria-label="Worker page navigation">
          <Link className="worker-nav-link" to="/worker/product-management">Add Product</Link>
          <Link className="back-link" to="/">Back to home</Link>
        </nav>
      </header>
      <div className="worker-auth-layout">
        <aside className="worker-auth-intro">
          <p className="eyebrow">Your craft, your workspace</p>
          <h1>Good work starts here.</h1>
          <p>Sign in to manage your product submissions, or register to join our maker community.</p>
          <span className="worker-auth-mark" aria-hidden="true">YD</span>
        </aside>
        <section className="worker-auth-card">
          <p className="eyebrow">Worker workspace</p>
          <div className="customer-auth-tabs" aria-label="Worker account options">
            <button className={isRegister ? 'customer-auth-tab active' : 'customer-auth-tab'} type="button" aria-pressed={isRegister} onClick={() => changeMode('register')}>Register</button>
            <button className={!isRegister ? 'customer-auth-tab active' : 'customer-auth-tab'} type="button" aria-pressed={!isRegister} onClick={() => changeMode('login')}>Login</button>
          </div>
          <h2>{isRegister ? 'Create your worker profile' : 'Welcome back'}</h2>
          <p className="worker-auth-copy">{isRegister ? 'Add your details to get started.' : 'Enter your worker details to open your workspace.'}</p>
          <form onSubmit={handleSubmit(submit)} noValidate>
            {isRegister ? (
              <>
                <Field id="worker-register-id" label="Worker ID" error={errors.workerId}>
                  <input id="worker-register-id" type="text" placeholder="Choose your worker ID" aria-invalid={Boolean(errors.workerId)} aria-describedby={errors.workerId ? 'worker-register-id-error' : undefined} {...register('workerId')} />
                </Field>
                <Field id="worker-name" label="Full name" error={errors.name}>
                  <input id="worker-name" type="text" autoComplete="name" placeholder="Your full name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'worker-name-error' : undefined} {...register('name')} />
                </Field>
                <Field id="worker-register-email" label="Email address" error={errors.email}>
                  <input id="worker-register-email" type="email" autoComplete="email" placeholder="name@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'worker-register-email-error' : undefined} {...register('email')} />
                </Field>
                <Field id="worker-phone" label="Phone number" error={errors.phone}>
                  <input id="worker-phone" type="tel" autoComplete="tel" placeholder="Your phone number" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'worker-phone-error' : undefined} {...register('phone')} />
                </Field>
                <Field id="worker-address" label="Address" error={errors.address}>
                  <textarea id="worker-address" rows={3} autoComplete="street-address" placeholder="Your home or work address" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? 'worker-address-error' : undefined} {...register('address')} />
                </Field>
                <Field id="worker-register-category" label="Work category" error={errors.category}>
                  <select id="worker-register-category" aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? 'worker-register-category-error' : undefined} {...register('category')}>
                    <option value="">Choose your category</option>
                    {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                  </select>
                </Field>
                <Field id="worker-experience" label="Experience" error={errors.experience}>
                  <select id="worker-experience" aria-invalid={Boolean(errors.experience)} aria-describedby={errors.experience ? 'worker-experience-error' : undefined} {...register('experience')}>
                    <option value="">Select your experience</option>
                    <option value="beginner">Just starting</option>
                    <option value="1-3">1–3 years</option>
                    <option value="4-7">4–7 years</option>
                    <option value="8+">8+ years</option>
                  </select>
                </Field>
                <Field id="worker-register-password" label="Create password" error={errors.password}>
                  <input id="worker-register-password" type="password" autoComplete="new-password" placeholder="At least 8 characters" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'worker-register-password-error' : undefined} {...register('password')} />
                </Field>
              </>
            ) : (
              <>
                <Field id="worker-id" label="Worker ID" error={errors.workerId}>
                  <input id="worker-id" type="text" placeholder="Enter your worker ID" aria-invalid={Boolean(errors.workerId)} aria-describedby={errors.workerId ? 'worker-id-error' : undefined} {...register('workerId')} />
                </Field>
                <Field id="worker-login-email" label="Work email" error={errors.email}>
                  <input id="worker-login-email" type="email" autoComplete="email" placeholder="name@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'worker-login-email-error' : undefined} {...register('email')} />
                </Field>
                <Field id="worker-login-category" label="Work category" error={errors.category}>
                  <select id="worker-login-category" aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? 'worker-login-category-error' : undefined} {...register('category')}>
                    <option value="">Choose your category</option>
                    {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                  </select>
                </Field>
                <Field id="worker-password" label="Password" error={errors.password}>
                  <input id="worker-password" type="password" autoComplete="current-password" placeholder="Enter your password" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'worker-password-error' : undefined} {...register('password')} />
                </Field>
              </>
            )}
            {notice && <p className="form-notice" role="status">{notice}</p>}
            {submitError && <p className="form-error" role="alert">{submitError}</p>}
            <button className="worker-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Please wait...' : isRegister ? 'Create worker profile' : 'Open worker dashboard'}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}
