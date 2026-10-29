import bcrypt from 'bcryptjs'
import Customer from '../Models/customer.js'
import Rider from '../Models/rider.js'
import StaffAccount from '../Models/staffAccount.js'
import Worker from '../Models/worker.js'
import connectDB from '../connection.js'

const demoPassword = '#sym:demoPassword'

const demoCustomer = {
  name: 'Demo Customer',
  phone: '+15555550101',
  address: '1 Demo Street',
  preferredCategory: 'women',
  email: 'customer@yourdesigns.test',
}

const demoWorker = {
  workerId: 'WORKER-DEMO-01',
  name: 'Demo Worker',
  email: 'worker@yourdesigns.test',
  phone: '+15555550102',
  address: '2 Demo Street',
  category: 'Tailoring',
  experience: '1-3',
}

const demoRider = {
  riderId: 'RIDER-DEMO-01',
  name: 'Demo Rider',
  email: 'rider@yourdesigns.test',
  phone: '+15555550103',
  vehicleType: 'motorcycle',
}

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

  const passwordHash = await bcrypt.hash(demoPassword, 10)

  await Customer.findOneAndUpdate(
    { email: demoCustomer.email },
    { $set: { ...demoCustomer, password: passwordHash } },
    { upsert: true, runValidators: true, setDefaultsOnInsert: true },
  )

  await Worker.findOneAndUpdate(
    { workerId: demoWorker.workerId },
    { $set: { ...demoWorker, password: passwordHash } },
    { upsert: true, runValidators: true, setDefaultsOnInsert: true },
  )

  await Rider.findOneAndUpdate(
    { riderId: demoRider.riderId },
    { $set: { ...demoRider, password: passwordHash } },
    { upsert: true, runValidators: true, setDefaultsOnInsert: true },
  )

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

  console.log('Created or refreshed demo login accounts for customer, worker, rider, and all staff roles.')
  console.log('Enter these matching details on the corresponding login forms:')
  console.log(JSON.stringify({
    customer: { fields: { email: demoCustomer.email, password: demoPassword } },
    worker: {
      fields: {
        workerId: demoWorker.workerId,
        email: demoWorker.email,
        category: demoWorker.category,
        password: demoPassword,
      },
    },
    rider: {
      fields: {
        riderId: demoRider.riderId,
        email: demoRider.email,
        phone: demoRider.phone,
        vehicleType: demoRider.vehicleType,
        password: demoPassword,
      },
    },
    staff: staffLoginDetails,
  }, null, 2))
} catch (error) {
  console.error('Could not create demo accounts:', error.message)
  process.exitCode = 1
} finally {
  const mongoose = await import('mongoose')
  await mongoose.default.disconnect()
}
