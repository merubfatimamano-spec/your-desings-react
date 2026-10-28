import CredentialLogin from './CredentialLogin.jsx'

const fields = [
  { name: 'adminId', label: 'Admin ID', type: 'text', placeholder: 'Enter your admin ID' },
  { name: 'adminEmail', label: 'Admin email', type: 'email', autoComplete: 'email', placeholder: 'name@example.com' },
  {
    name: 'adminDepartment',
    label: 'Department',
    type: 'select',
    options: [
      { value: 'operations', label: 'Operations' },
      { value: 'finance', label: 'Finance' },
      { value: 'people', label: 'People and staff' },
      { value: 'technology', label: 'Technology' },
    ],
  },
  { name: 'securityCode', label: 'Security code', type: 'text', placeholder: 'Enter your admin security code' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: 'Enter your password' },
]

export default function AdminLogin() {
  return (
    <CredentialLogin
      eyebrow="Administrator access"
      title="Admin sign in"
      description="Sign in to manage platform operations and access reports."
      fields={fields}
      variant="admin"
      role="admin"
    />
  )
}
