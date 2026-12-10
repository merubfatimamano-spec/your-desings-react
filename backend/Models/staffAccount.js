import mongoose from 'mongoose'

const staffRoles = [
  'admin',
  'store-manager',
  'order-manager',
  'inventory-manager',
  'staff-manager',
  'support',
]

const staffAccountSchema = new mongoose.Schema({
  role: { type: String, required: true, enum: staffRoles, unique: true },
  name: { type: String, required: true, trim: true },
  identifierField: { type: String, required: true, trim: true },
  identifier: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, trim: true },
  extraField: { type: String, trim: true },
  extraValue: { type: String, trim: true },
  password: { type: String, required: true, select: false },
  securityCodeHash: { type: String, select: false },
}, { timestamps: true })

staffAccountSchema.index({ role: 1, identifier: 1 }, { unique: true })
staffAccountSchema.index({ role: 1, email: 1 }, { unique: true })

const StaffAccount = mongoose.model('StaffAccount', staffAccountSchema)

export default StaffAccount
