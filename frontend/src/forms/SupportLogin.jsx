import CredentialLogin from './CredentialLogin.jsx'

const fields = [
  { name: 'supportId', label: 'Support agent ID', type: 'text', placeholder: 'Enter your support ID' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', placeholder: 'name@example.com' },
  {
    name: 'supportQueue',
    label: 'Support queue',
    type: 'select',
    options: [
      { value: 'orders', label: 'Orders and delivery' },
      { value: 'designs', label: 'Design help' },
      { value: 'accounts', label: 'Customer accounts' },
    ],
  },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: 'Enter your password' },
]

export default function SupportLogin() {
  return (
    <CredentialLogin
      eyebrow="Support workspace"
      title="Support agent sign in"
      description="Access customer requests and support conversations."
      fields={fields}
      variant="support"
      role="support"
    />
  )
}
