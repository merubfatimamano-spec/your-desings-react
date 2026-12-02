import bcrypt from 'bcryptjs'
import Rider from '../Models/rider.js'
import Worker from '../Models/worker.js'

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isValidPhone(phone) {
  return /^[+]?[\d\s()-]{7,20}$/.test(phone)
}

export async function getWorkers(req, res) {
  try {
    const workers = await Worker.find()
      .select('workerId name email phone category experience')
      .sort({ createdAt: -1 })
      .lean()

    return res.status(200).json({ workers })
  } catch (error) {
    console.error('Worker list error:', error.message)
    return res.status(500).json({ message: 'Failed to load workers.' })
  }
}

export async function registerWorker(req, res) {
  const { workerId, name, email, phone, address, category, experience, password } = req.body || {}

  const fields = [workerId, name, email, phone, address, category, experience, password]
  if (fields.some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Complete all required worker fields.' })
  }

  if (!isValidEmail(email.trim()) || !isValidPhone(phone.trim())) {
    return res.status(400).json({ message: 'Enter a valid email address and phone number.' })
  }

  if (password.trim().length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters.' })
  }

  try {
    // Worker password ko hash karke database mein save karte hain.
    const passwordHash = await bcrypt.hash(password, 12)
    const worker = await Worker.create({
      workerId: workerId.trim(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      category: category.trim(),
      experience: experience.trim(),
      password: passwordHash,
    })

    return res.status(201).json({
      message: 'Worker profile created successfully.',
      worker: {
        workerId: worker.workerId,
        name: worker.name,
        email: worker.email,
        phone: worker.phone,
        category: worker.category,
        experience: worker.experience,
      },
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'That worker ID or email is already registered.' })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Worker details are invalid.' })
    }

    console.error('Worker registration error:', error.message)
    return res.status(500).json({ message: 'Failed to create worker profile.' })
  }
}

export async function getRiders(req, res) {
  try {
    const riders = await Rider.find()
      .select('riderId name email phone vehicleType')
      .sort({ createdAt: -1 })
      .lean()

    return res.status(200).json({ riders })
  } catch (error) {
    console.error('Rider list error:', error.message)
    return res.status(500).json({ message: 'Failed to load riders.' })
  }
}

export async function registerRider(req, res) {
  const { riderId, name, email, phone, vehicleType, password } = req.body || {}

  const fields = [riderId, name, email, phone, vehicleType, password]
  if (fields.some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Complete all required rider fields.' })
  }

  if (!isValidEmail(email.trim()) || !isValidPhone(phone.trim())) {
    return res.status(400).json({ message: 'Enter a valid email address and phone number.' })
  }

  if (password.trim().length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters.' })
  }

  if (!['motorcycle', 'bicycle', 'car'].includes(vehicleType)) {
    return res.status(400).json({ message: 'Choose a valid vehicle type.' })
  }

  try {
    // Rider password ko hash karke database mein save karte hain.
    const passwordHash = await bcrypt.hash(password, 12)
    const rider = await Rider.create({
      riderId: riderId.trim(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      vehicleType,
      password: passwordHash,
    })

    return res.status(201).json({
      message: 'Rider profile created successfully.',
      rider: {
        riderId: rider.riderId,
        name: rider.name,
        email: rider.email,
        phone: rider.phone,
        vehicleType: rider.vehicleType,
      },
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'That rider ID or email is already registered.' })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Rider details are invalid.' })
    }

    console.error('Rider registration error:', error.message)
    return res.status(500).json({ message: 'Failed to create rider profile.' })
  }
}
