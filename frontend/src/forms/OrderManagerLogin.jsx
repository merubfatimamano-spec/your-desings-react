import CredentialLogin from './CredentialLogin.jsx'

const fields = [
  { name: 'managerId', label: 'Manager ID', type: 'text', placeholder: 'Enter your manager ID' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', placeholder: 'name@example.com' },
  {
    name: 'orderRegion',
    label: 'Order region',
    type: 'select',
    options: [
      { value: 'north', label: 'North' },
      { value: 'central', label: 'Central' },
      { value: 'south', label: 'South' },
    ],
  },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: 'Enter your password' },
]

export default function OrderManagerLogin() {
  return (
    <CredentialLogin
      eyebrow="Order workspace"
      title="Order manager sign in"
      description="Track incoming orders and coordinate fulfillment."
      fields={fields}
      variant="orders"
      role="order-manager"
    />
  )
}
