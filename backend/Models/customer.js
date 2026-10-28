import mongoose from 'mongoose'

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  preferredCategory: {
    type: String,
    required: true,
    enum: ['women', 'embroidery', 'men', 'western', 'bridal'],
  },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true, select: false },
}, { timestamps: true })

const Customer = mongoose.model('Customer', customerSchema)

export default Customer
