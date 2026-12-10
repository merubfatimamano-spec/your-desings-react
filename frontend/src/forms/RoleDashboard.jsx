import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { UserContext } from '../contexts/UserContext.jsx'

const roleLabels = {
  admin: 'Admin',
  'store-manager': 'Store Manager',
  'order-manager': 'Order Manager',
  'inventory-manager': 'Inventory Manager',
  'staff-manager': 'Staff Manager',
  support: 'Support',
  rider: 'Rider',
}

const loginPaths = {
  admin: '/login/admin',
  'store-manager': '/login/store-manager',
  'order-manager': '/login/order-manager',
  'inventory-manager': '/login/inventory-manager',
  'staff-manager': '/login/staff-manager',
  support: '/login/support',
  rider: '/login/rider',
}

export default function RoleDashboard({ role }) {
  const { signOut, user } = useContext(UserContext)
  const roleLabel = roleLabels[role]

  return (
    <main className="role-dashboard-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to={loginPaths[role]} onClick={signOut}>Sign out</Link>
      </header>
      <section className="admin-heading container">
        <p className="eyebrow">{roleLabel} workspace</p>
        <h1 className="section-title">Welcome {roleLabel}, {user.name}!</h1>
      </section>
    </main>
  )
}
