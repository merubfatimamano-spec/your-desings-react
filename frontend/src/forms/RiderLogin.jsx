
import { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { getApiErrorMessage, loginRider, registerRider } from '../services/api.js'
import { UserContext } from '../contexts/UserContext.jsx'

const vehicleTypes = [
  { value: 'motorcycle', label: 'Motorcycle' },
  { value: 'bicycle', label: 'Bicycle' },
  { value: 'car', label: 'Car' },
]

const loginSchema = z.object({
  riderId: z.string().trim().min(1, 'Rider ID is required'),
  email: z.string().trim().min(1, 'Work email is required').email('Enter a valid email address'),
  phone: z.string().trim().min(1, 'Phone number is required').regex(/^[+]?[\d\s()-]{7,20}$/, 'Enter a valid phone number'),
  vehicleType: z.string().min(1, 'Vehicle type is required'),
  password: z.string().min(1, 'Password is required'),
})

const registerSchema = loginSchema.extend({
  name: z.string().trim().min(1, 'Full name is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function RiderLogin() {
  const { signIn } = useContext(UserContext)
  const navigate = useNavigate()
  const [isRegister, setIsRegister] = useState(false)
  const [notice, setNotice] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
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
    setIsRegister(nextMode)
    setNotice('')
    setSubmitError('')
    reset()
  }

  async function submit(data) {
    setNotice('')
    setSubmitError('')

    if (!isRegister) {
      setIsSubmitting(true)
      try {
        const { data: result } = await loginRider(data)

        signIn({ name: result.rider.name, role: 'rider' }, result.token)

        navigate('/login/success', {
          replace: true,
          state: { role: 'rider' },
        })
      } catch (error) {
        setSubmitError(getApiErrorMessage(error, 'Unable to sign in.'))
      } finally {
        setIsSubmitting(false)
      }
      return
    }

    setIsSubmitting(true)
    try {
      const { data: result } = await registerRider(data)
      setNotice(result.message || 'Rider profile created successfully.')
      reset()
    } catch (error) {
      setSubmitError(getApiErrorMessage(error, 'Unable to create rider profile.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page credential-page credential-rider">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card credential-card">
        <div className="credential-intro">
          <p className="eyebrow">Delivery workspace</p>
          <h1>{isRegister ? 'Create rider profile' : 'Rider sign in'}</h1>
          <p>{isRegister ? 'Register your rider details to be added to the team list.' : 'Access your delivery route and assigned orders.'}</p>
        </div>
        <div className="customer-auth-tabs" aria-label="Rider account options">
          <button className={isRegister ? 'customer-auth-tab active' : 'customer-auth-tab'} type="button" aria-pressed={isRegister} onClick={() => changeMode(true)}>Register</button>
          <button className={!isRegister ? 'customer-auth-tab active' : 'customer-auth-tab'} type="button" aria-pressed={!isRegister} onClick={() => changeMode(false)}>Login</button>
        </div>
        <form onSubmit={handleSubmit(submit)} noValidate>
          {isRegister && (
            <div className="credential-field">
              <label htmlFor="rider-name">Full name</label>
              <input id="rider-name" type="text" autoComplete="name" {...register('name')} />
              {errors.name && <span className="form-error" role="alert">{errors.name.message}</span>}
            </div>
          )}
          <div className="credential-field">
            <label htmlFor="riderId">Rider ID</label>
            <input id="riderId" type="text" placeholder="Enter your rider ID" {...register('riderId')} />
            {errors.riderId && <span className="form-error" role="alert">{errors.riderId.message}</span>}
          </div>
          <div className="credential-field">
            <label htmlFor="rider-email">Work email</label>
            <input id="rider-email" type="email" autoComplete="email" placeholder="name@example.com" {...register('email')} />
            {errors.email && <span className="form-error" role="alert">{errors.email.message}</span>}
          </div>
          <div className="credential-field">
            <label htmlFor="rider-phone">Phone number</label>
            <input id="rider-phone" type="tel" autoComplete="tel" placeholder="Your registered phone number" {...register('phone')} />
            {errors.phone && <span className="form-error" role="alert">{errors.phone.message}</span>}
          </div>
          <div className="credential-field">
            <label htmlFor="vehicleType">Vehicle type</label>
            <select id="vehicleType" {...register('vehicleType')}>
              <option value="">Choose vehicle type</option>
              {vehicleTypes.map((vehicle) => <option key={vehicle.value} value={vehicle.value}>{vehicle.label}</option>)}
            </select>
            {errors.vehicleType && <span className="form-error" role="alert">{errors.vehicleType.message}</span>}
          </div>
          <div className="credential-field">
            <label htmlFor="rider-password">{isRegister ? 'Create password' : 'Password'}</label>
            <input id="rider-password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'} {...register('password')} />
            {errors.password && <span className="form-error" role="alert">{errors.password.message}</span>}
          </div>
          {notice && <p className="form-notice" role="status">{notice}</p>}
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          <button className="login-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating profile...' : isRegister ? 'Create rider profile' : 'Login'}
          </button>
        </form>
      </section>
    </main>
  )
}
