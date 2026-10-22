import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'

export default function CredentialLogin({ eyebrow, title, description, fields, variant }) {
  const [notice, setNotice] = useState('')
  const schema = z.object(Object.fromEntries(fields.map((field) => [
    field.name,
    field.type === 'email'
      ? z.string().trim().min(1, `${field.label} is required`).email('Enter a valid email address')
      : field.type === 'select'
        ? z.string().min(1, `${field.label} is required`).refine(
          (value) => field.options.some((option) => option.value === value),
          `Choose a valid ${field.label.toLowerCase()}`,
        )
        : field.type === 'tel'
          ? z.string().trim().min(1, `${field.label} is required`).regex(/^[+]?[\d\s()-]{7,20}$/, 'Enter a valid phone number')
          : z.string().trim().min(1, `${field.label} is required`),
  ])))
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  })

  function submit() {
    setNotice('Your details are valid. Sign-in is not connected to an account service yet.')
  }

  return (
    <main className={`login-page credential-page credential-${variant}`}>
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/">Back to home</Link>
      </header>
      <section className="login-card credential-card">
        <div className="credential-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <form onSubmit={handleSubmit(submit)} noValidate>
          {fields.map((field) => {
            const error = errors[field.name]
            return (
              <div className="credential-field" key={field.name}>
                <label htmlFor={field.name}>{field.label}</label>
                {field.type === 'select' ? (
                  <select
                    id={field.name}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${field.name}-error` : undefined}
                    {...register(field.name)}
                  >
                    <option value="">Choose {field.label.toLowerCase()}</option>
                    {field.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                ) : (
                  <input
                    id={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${field.name}-error` : undefined}
                    {...register(field.name)}
                  />
                )}
                {error && <span className="form-error" id={`${field.name}-error`} role="alert">{error.message}</span>}
              </div>
            )
          })}
          {notice && <p className="form-notice" role="status">{notice}</p>}
          <button className="login-submit" type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
