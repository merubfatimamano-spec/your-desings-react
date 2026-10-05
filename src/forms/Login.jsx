import { useState } from 'react'

export default function Login({ role, description, identityLabel = 'Email address', identityType = 'email' }) {
	const [submitted, setSubmitted] = useState(false)

	function handleSubmit(event) {
		event.preventDefault()
		setSubmitted(true)
	}

	return (
		<div className="login-form-wrap">
			<p className="eyebrow">WELCOME BACK</p>
			<h2>{role}</h2>
			<p className="form-description">{description}</p>
			<form className="stakeholder-form" onSubmit={handleSubmit}>
				<label>
					{identityLabel}
					<input
						type={identityType}
						name="identity"
						autoComplete={identityType === 'email' ? 'username' : 'off'}
						placeholder={identityType === 'email' ? 'name@company.com' : `Enter your ${identityLabel.toLowerCase()}`}
						required
					/>
				</label>
				<label>
					Password
					<input type="password" name="password" autoComplete="current-password" placeholder="Enter your password" required />
				</label>
				<div className="form-options">
					<label className="remember-option">
						<input type="checkbox" name="remember" />
						<span>Remember me</span>
					</label>
					<button className="text-button" type="button">Forgot password?</button>
				</div>
				<button className="login-submit" type="submit">Sign in <span aria-hidden="true">&#8594;</span></button>
				{submitted && <p className="demo-message" role="status">Demo form only. Authentication is not connected.</p>}
			</form>
			<p className="form-help">Need access? <a href="mailto:access@threadline.example">Contact your workspace administrator</a></p>
		</div>
	)
}
