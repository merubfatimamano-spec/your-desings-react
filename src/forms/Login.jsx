export default function Login({ role, description, identityLabel = 'Email address', identityType = 'email' }) {
	const formId = role.toLowerCase().replace(/[^a-z0-9]+/g, '-')

	return (
		<div className="card h-100 shadow-sm border-0">
			<div className="card-body p-4">
				<h2 className="text-center fw-bold mb-2" style={{ color: '#0f3d33' }}>{role}</h2>
				<p className="text-center text-secondary mb-4">{description}</p>
				<div>
					<div className="mb-3">
						<label htmlFor={`${formId}-identity`} className="form-label">{identityLabel}</label>
						<input
							className="form-control form-control-lg"
							id={`${formId}-identity`}
							type={identityType}
							placeholder={identityType === 'email' ? 'name@company.com' : `Enter your ${identityLabel}`}
						/>
					</div>
					<div className="mb-3">
						<label htmlFor={`${formId}-password`} className="form-label">Password</label>
						<input
							className="form-control form-control-lg"
							id={`${formId}-password`}
							type="password"
							placeholder="Enter your password"
						/>
					</div>
					<button
						type="button"
						className="btn btn-lg w-100"
						style={{ backgroundColor: '#0f3d33', borderColor: '#0f3d33', color: '#c9a24b' }}
					>
						Login
					</button>
				</div>
			</div>
		</div>
	)
}
