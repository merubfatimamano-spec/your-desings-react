import CredentialLogin from './CredentialLogin.jsx'

const fields = [
  { name: 'storeId', label: 'Store ID', type: 'text', placeholder: 'Enter your store ID' },
  { name: 'email', label: 'Store email', type: 'email', autoComplete: 'email', placeholder: 'name@example.com' },
  { name: 'branch', label: 'Branch / city', type: 'text', placeholder: 'Enter your branch or city' },
  { name: 'phone', label: 'Store contact number', type: 'tel', autoComplete: 'tel', placeholder: 'Store phone number' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: 'Enter your password' },
]

export default function StoreManagerLogin() {
  return (
    <CredentialLogin
      eyebrow="Store workspace"
      title="Store manager sign in"
      description="Manage store operations, orders, and customer activity."
      fields={fields}
      variant="store"
      role="store-manager"
    />
  )
}
