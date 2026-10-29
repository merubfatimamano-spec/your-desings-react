import bcrypt from 'bcryptjs'
import StaffAccount from '../Models/staffAccount.js'
import connectDB from '../connection.js'

const demoPassword = '#sym:demoPassword'
const demoAccounts = [
  {
    role: 'admin',
    identifierField: 'adminId',
    identifier: 'ADMIN-DEMO-01',
    email: 'admin@yourdesigns.test',
    extraField: 'adminDepartment',
    extraValue: 'operations',
    securityCode: 'AdminDemo2026',
    password: demoPassword,
  },
  {
    role: 'store-manager',
    identifierField: 'storeId',
    identifier: 'STORE-DEMO-01',
    email: 'store@yourdesigns.test',
    extraField: 'branch',
    extraValue: 'Demo City',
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

  const passwordHash = await bcrypt.hash(demoPassword, 10)

  for (const account of demoAccounts) {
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
      { upsert: true, returnDocument: 'after', runValidators: true, setDefaultsOnInsert: true },
    )
  }

  console.log(`Created or refreshed ${demoAccounts.length} demo staff accounts.`)
  console.log(`Shared demo password: ${demoPassword}`)
  console.log(`Admin security code: ${demoAccounts[0].securityCode}`)
} catch (error) {
  console.error('Could not create demo staff accounts:', error.message)
  process.exitCode = 1
} finally {
  const mongoose = await import('mongoose')
  await mongoose.default.disconnect()
}
