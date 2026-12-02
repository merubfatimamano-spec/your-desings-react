import bcrypt from 'bcryptjs'
import StaffAccount from '../Models/staffAccount.js'
import connectDB from '../connection.js'

const demoPassword = '#sym:demoPassword'

const demoStaffAccounts = [
  {
    role: 'admin',
    identifierField: 'adminId',
    identifier: 'ADMIN-DEMO-01',
    email: 'admin@yourdesigns.test',
    extraField: 'adminDepartment',
    extraValue: 'operations',
    securityCode: 'AdminDemo2026',
  },
  {
    role: 'store-manager',
    identifierField: 'storeId',
    identifier: 'STORE-DEMO-01',
    email: 'store@yourdesigns.test',
    extraField: 'branch',
    extraValue: 'Demo City',
    phone: '+15555550104',
  },
  {
    role: 'order-manager',
    identifierField: 'managerId',
    identifier: 'ORDER-DEMO-01',
    email: 'orders@yourdesigns.test',
    extraField: 'orderRegion',
    extraValue: 'central',
  },
  {
    role: 'inventory-manager',
    identifierField: 'employeeId',
    identifier: 'INVENTORY-DEMO-01',
    email: 'inventory@yourdesigns.test',
    extraField: 'inventoryArea',
    extraValue: 'finished-goods',
  },
  {
    role: 'staff-manager',
    identifierField: 'managerId',
    identifier: 'STAFF-DEMO-01',
    email: 'staff@yourdesigns.test',
    extraField: 'department',
    extraValue: 'tailoring',
  },
  {
    role: 'support',
    identifierField: 'supportId',
    identifier: 'SUPPORT-DEMO-01',
    email: 'support@yourdesigns.test',
    extraField: 'supportQueue',
    extraValue: 'orders',
  },
]

try {
  await connectDB()

  // Demo account ka password bhi hash karke save hota hai.
  const passwordHash = await bcrypt.hash(demoPassword, 12)

  for (const account of demoStaffAccounts) {
    const { securityCode, ...accountFields } = account
    await StaffAccount.findOneAndUpdate(
      { role: account.role, identifier: account.identifier },
      {
        $set: {
          ...accountFields,
          password: passwordHash,
          ...(securityCode
            ? { securityCodeHash: await bcrypt.hash(securityCode, 10) }
            : {}),
        },
      },
      { upsert: true, runValidators: true, setDefaultsOnInsert: true },
    )
  }

  const staffLoginDetails = demoStaffAccounts.map((account) => ({
    role: account.role,
    fields: {
      [account.identifierField]: account.identifier,
      [account.role === 'admin' ? 'adminEmail' : 'email']: account.email,
      [account.extraField]: account.extraValue,
      ...(account.phone ? { phone: account.phone } : {}),
      ...(account.securityCode ? { securityCode: account.securityCode } : {}),
      password: demoPassword,
    },
  }))

  console.log('Created or refreshed demo staff login accounts.')
  console.log('Enter these matching details on the corresponding login forms:')
  console.log(JSON.stringify({
    staff: staffLoginDetails,
  }, null, 2))
} catch (error) {
  console.error('Could not create demo accounts:', error.message)
  process.exitCode = 1
} finally {
  const mongoose = await import('mongoose')
  await mongoose.default.disconnect()
}
