import CredentialLogin from './CredentialLogin.jsx'

const fields = [
  { name: 'managerId', label: 'Manager ID', type: 'text', placeholder: 'Enter your manager ID' },
  { name: 'email', label: 'Manager email', type: 'email', autoComplete: 'email', placeholder: 'name@example.com' },
  {
    name: 'department',
    label: 'Team department',
    type: 'select',
    options: [
      { value: 'tailoring', label: 'Tailoring' },
      { value: 'embroidery', label: 'Embroidery' },
      { value: 'design', label: 'Design' },
      { value: 'delivery', label: 'Delivery' },
    ],
  },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: 'Enter your password' },
]

export default function StaffManagerLogin() {
  return (
    <CredentialLogin
      eyebrow="Staff workspace"
      title="Staff manager sign in"
      description="Coordinate staff access, shifts, and team assignments."
      fields={fields}
      variant="staff"
      role="staff-manager"
    />
  )
}
