import CredentialLogin from './CredentialLogin.jsx'

const fields = [
  { name: 'employeeId', label: 'Employee ID', type: 'text', placeholder: 'Enter your employee ID' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', placeholder: 'name@example.com' },
  {
    name: 'inventoryArea',
    label: 'Inventory area',
    type: 'select',
    options: [
      { value: 'fabric', label: 'Fabric and materials' },
      { value: 'finished-goods', label: 'Finished products' },
      { value: 'tools', label: 'Tools and equipment' },
    ],
  },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: 'Enter your password' },
]

export default function InventoryManagerLogin() {
  return (
    <CredentialLogin
      eyebrow="Inventory workspace"
      title="Inventory manager sign in"
      description="Review stock levels, materials, and inventory movements."
      fields={fields}
      variant="inventory"
      role="inventory-manager"
    />
  )
}
