import bcrypt from 'bcryptjs'
import Customer from '../Models/customer.js'
import Rider from '../Models/rider.js'
import StaffAccount from '../Models/staffAccount.js'
import Worker from '../Models/worker.js'

const staffRoles = [
  'admin',
  'store-manager',
  'order-manager',
  'inventory-manager',
  'staff-manager',
  'support',
]

function validEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function validPhone(phone) {
  return typeof phone === 'string' && /^[+]?[\d\s()-]{7,20}$/.test(phone)
}

export async function registerCustomer(req, res) {
  const { name, phone, address, preferredCategory, email, password } = req.body || {}
  const fields = [name, phone, address, preferredCategory, email, password]

  if (fields.some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Complete all required customer fields.' })
  }

  if (!validEmail(email.trim()) || !validPhone(phone.trim())) {
    return res.status(400).json({ message: 'Enter a valid email address and phone number.' })
  }

  if (password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters.' })
  }

  try {
    const customer = await Customer.create({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      preferredCategory,
      email: email.trim(),
      password: await bcrypt.hash(password, 10),
    })

    return res.status(201).json({
      message: 'Account created successfully. You can now sign in.',
      customer: { id: customer._id, name: customer.name, email: customer.email },
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'An account with that email already exists.' })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Customer details are invalid.' })
    }

    console.error('Customer registration error:', error.message)
    return res.status(500).json({ message: 'Failed to create customer account.' })
  }
}

export async function loginCustomer(req, res) {
  const { email, password } = req.body || {}

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return res.status(400).json({ message: 'Email and password are required.' })
  }

  try {
    const customer = await Customer.findOne({ email: email.trim().toLowerCase() }).select('+password')
    if (!customer || !(await bcrypt.compare(password, customer.password))) {
      return res.status(401).json({ message: 'Email or password is incorrect.' })
    }

    return res.status(200).json({
      message: 'Signed in successfully.',
      customer: { id: customer._id, name: customer.name, email: customer.email },
    })
  } catch (error) {
    console.error('Customer sign-in error:', error.message)
    return res.status(500).json({ message: 'Unable to sign in right now.' })
  }
}

export async function loginWorker(req, res) {
  const { workerId, email, category, password } = req.body || {}

  if ([workerId, email, category, password].some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Worker ID, email, category and password are required.' })
  }

  try {
    const worker = await Worker.findOne({
      workerId: workerId.trim(),
      email: email.trim().toLowerCase(),
      category,
    }).select('+password')

    if (!worker || !(await bcrypt.compare(password, worker.password))) {
      return res.status(401).json({ message: 'Worker credentials are incorrect.' })
    }

    return res.status(200).json({
      message: 'Signed in successfully.',
      worker: { workerId: worker.workerId, name: worker.name },
    })
  } catch (error) {
    console.error('Worker sign-in error:', error.message)
    return res.status(500).json({ message: 'Unable to sign in right now.' })
  }
}

export async function loginRider(req, res) {
  const { riderId, email, phone, vehicleType, password } = req.body || {}

  if ([riderId, email, phone, vehicleType, password].some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Complete all rider sign-in fields.' })
  }

  try {
    const rider = await Rider.findOne({
      riderId: riderId.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      vehicleType,
    }).select('+password')

    if (!rider || !(await bcrypt.compare(password, rider.password))) {
      return res.status(401).json({ message: 'Rider credentials are incorrect.' })
    }

    return res.status(200).json({
      message: 'Signed in successfully.',
      rider: { riderId: rider.riderId, name: rider.name },
    })
  } catch (error) {
    console.error('Rider sign-in error:', error.message)
    return res.status(500).json({ message: 'Unable to sign in right now.' })
  }
}

export async function loginStaff(req, res) {
  const { role, identifierField, identifier, email, phone, extraField, extraValue, securityCode, password } = req.body || {}

  if (!staffRoles.includes(role) ||
      [identifierField, identifier, email, password].some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Complete all required sign-in fields.' })
  }

  try {
    const staff = await StaffAccount.findOne({
      role,
      identifierField,
      identifier: identifier.trim(),
      email: email.trim().toLowerCase(),
      ...(typeof phone === 'string' ? { phone: phone.trim() } : {}),
      extraField: extraField || '',
      extraValue: extraValue || '',
    }).select('+password +securityCodeHash')

    const passwordMatches = staff && await bcrypt.compare(password, staff.password)
    const codeMatches = role !== 'admin' || (
      staff?.securityCodeHash &&
      typeof securityCode === 'string' &&
      await bcrypt.compare(securityCode, staff.securityCodeHash)
    )

    if (!passwordMatches || !codeMatches) {
      return res.status(401).json({ message: 'Sign-in details are incorrect.' })
    }

    return res.status(200).json({
      message: 'Signed in successfully.',
      account: { role: staff.role, identifier: staff.identifier },
    })
  } catch (error) {
    console.error('Staff sign-in error:', error.message)
    return res.status(500).json({ message: 'Unable to sign in right now.' })
  }
}
