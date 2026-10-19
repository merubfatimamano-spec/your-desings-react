import CredentialLogin from './CredentialLogin.jsx'

const fields = [
  { name: 'riderId', label: 'Rider ID', type: 'text', placeholder: 'Enter your rider ID' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', placeholder: 'name@example.com' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', placeholder: 'Your registered phone number' },
  {
    name: 'vehicleType',
    label: 'Vehicle type',
    type: 'select',
    options: [
      { value: 'motorcycle', label: 'Motorcycle' },
      { value: 'bicycle', label: 'Bicycle' },
      { value: 'car', label: 'Car' },
    ],
  },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: 'Enter your password' },
]

export default function RiderLogin() {
  return (
    <CredentialLogin
      eyebrow="Delivery workspace"
      title="Rider sign in"
      description="Access your delivery route and assigned orders."
      fields={fields}
      variant="rider"
    />
  )
}
