import { useState } from 'react'
// import UserLogin from './forms/UserLogin.jsx'
import RiderLogin from './forms/RiderLogin.jsx'
// import AdminLogin from './forms/AdminLogin.jsx'
// import OwnerLogin from './forms/OwnerLogin.jsx'
// import WorkerLogin from './forms/WorkerLogin.jsx'
// import ProductCheckerLogin from './forms/ProductCheckerLogin.jsx'
// import MarketManagerLogin from './forms/MarketManagerLogin.jsx'
// import StaffManagerLogin from './forms/StaffManagerLogin.jsx'
// import StoreManagerLogin from './forms/StoreManagerLogin.jsx'
// import InventoryManagerLogin from './forms/InventoryManagerLogin.jsx'
// import OrderManagerLogin from './forms/OrderManagerLogin.jsx'
// import SupportLogin from './forms/SupportLogin.jsx'

const loginOptions = [
	// { id: 'user', label: 'User', component: UserLogin },
	{ id: 'rider', label: 'Rider', component: RiderLogin },
	// { id: 'admin', label: 'Admin', component: AdminLogin },
	// { id: 'owner', label: 'Owner admin', component: OwnerLogin },
	// { id: 'worker', label: 'Worker', component: WorkerLogin },
	// { id: 'product-checker', label: 'Product checker', component: ProductCheckerLogin },
	// { id: 'market-manager', label: 'Market manager', component: MarketManagerLogin },
	// { id: 'staff-manager', label: 'Staff manager', component: StaffManagerLogin },
	// { id: 'store-manager', label: 'Store manager', component: StoreManagerLogin },
	// { id: 'inventory-manager', label: 'Inventory manager', component: InventoryManagerLogin },
	// { id: 'order-manager', label: 'Order manager', component: OrderManagerLogin },
	// { id: 'support', label: 'Support agent', component: SupportLogin },
]

export default function App() {
	const [activeLogin, setActiveLogin] = useState('user')
	const ActiveLogin = loginOptions.find((option) => option.id === activeLogin).component

	return (
		<main className="login-page">
			{/* Landing page paused while the stakeholder login screens are in use. */}
			{/* <LandingPage /> */}
			<header className="login-header">
				<a className="login-brand" href="#home" aria-label="Threadline home">
					<span className="brand-mark">T</span>
					<span>threadline</span>
				</a>
				<span className="header-note">STAKEHOLDER ACCESS</span>
			</header>

			<section className="login-layout" aria-label="Stakeholder sign in">
				<aside className="role-panel">
					<p className="eyebrow">PORTAL DIRECTORY</p>
					<h1>Choose your<br />workspace.</h1>
					<p className="role-intro">Select a stakeholder role to open its sign-in form.</p>
					<nav className="role-list" aria-label="Login roles">
						{loginOptions.map((option, index) => (
							<button
								className={`role-option${activeLogin === option.id ? ' is-active' : ''}`}
								type="button"
								key={option.id}
								onClick={() => setActiveLogin(option.id)}
								aria-pressed={activeLogin === option.id}
							>
								<span className="role-index">{String(index + 1).padStart(2, '0')}</span>
								<span>{option.label}</span>
								<span className="role-arrow" aria-hidden="true">&#8599;</span>
							</button>
						))}
					</nav>
					<p className="panel-footnote">Frontend preview <span>•</span> Sign-in is not connected</p>
				</aside>

				<section className="form-stage" aria-live="polite">
					<div className="form-stage-top">
						<span>THREADLINE / PORTAL</span>
						<span>01 — 12</span>
					</div>
					<ActiveLogin />
					<p className="form-legal">By continuing, you agree to the workspace access terms.</p>
				</section>
			</section>
			<footer className="login-footer">
				<span>THREADLINE WORKSPACE</span>
				<span>DESIGNED FOR EVERY ROLE</span>
			</footer>
		</main>
	)
}

