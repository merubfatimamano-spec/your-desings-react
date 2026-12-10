import bcrypt from 'bcryptjs'
import StaffAccount from '../Models/staffAccount.js'
import connectDB from '../connection.js'

const staffRoles = [
  'admin',
  'store-manager',
  'order-manager',
  'inventory-manager',
  'staff-manager',
  'support',
]

function getAccounts() {
  let accounts
  try {
    accounts = JSON.parse(process.env.STAFF_ACCOUNTS_JSON || '')
  } catch {
    throw new Error('STAFF_ACCOUNTS_JSON must contain a valid JSON array.')
  }

  if (!Array.isArray(accounts) || accounts.length !== staffRoles.length) {
    throw new Error(`STAFF_ACCOUNTS_JSON must define exactly one account for each role: ${staffRoles.join(', ')}.`)
  }

  const roles = new Set()
  for (const account of accounts) {
    const requiredFields = [
      'role', 'name', 'identifierField', 'identifier', 'email',
      'extraField', 'extraValue', 'password',
      ...(account?.role === 'admin' ? ['securityCode'] : []),
    ]
    if (
      !account ||
      requiredFields.some((field) => typeof account[field] !== 'string' || !account[field].trim()) ||
      !staffRoles.includes(account.role) ||
      roles.has(account.role)
    ) {
      throw new Error('Each staff account must have a unique valid role and all required non-empty string fields.')
    }
    roles.add(account.role)
  }

  if (staffRoles.some((role) => !roles.has(role))) {
    throw new Error(`STAFF_ACCOUNTS_JSON must define exactly one account for each role: ${staffRoles.join(', ')}.`)
  }

  return accounts
}

try {
  const accounts = getAccounts()
  await connectDB()
  await StaffAccount.collection.createIndex({ role: 1 }, { unique: true })

  for (const account of accounts) {
    const existing = await StaffAccount.findOne({ role: account.role })
    if (existing) {
      if (!existing.name) {
        await StaffAccount.updateOne(
          { role: account.role, $or: [{ name: { $exists: false } }, { name: null }, { name: '' }] },
          { $set: { name: account.name } },
        )
      }
      console.log(`${account.role} is already initialized; credentials were not changed.`)
      continue
    }

    await StaffAccount.create({
      role: account.role,
      name: account.name.trim(),
      identifierField: account.identifierField.trim(),
      identifier: account.identifier.trim(),
      email: account.email.trim().toLowerCase(),
      ...(account.phone ? { phone: account.phone.trim() } : {}),
      extraField: account.extraField.trim(),
      extraValue: account.extraValue.trim(),
      password: await bcrypt.hash(account.password, 12),
      ...(account.role === 'admin'
        ? { securityCodeHash: await bcrypt.hash(account.securityCode, 10) }
        : {}),
    })
    console.log(`${account.role} account initialized.`)
  }
} catch (error) {
  console.error('Could not initialize staff accounts:', error.message)
  process.exitCode = 1
} finally {
  const mongoose = await import('mongoose')
  await mongoose.default.disconnect()
}
