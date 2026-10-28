import mongoose from 'mongoose'

const riderSchema = new mongoose.Schema({
  riderId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  vehicleType: {
    type: String,
    required: true,
    enum: ['motorcycle', 'bicycle', 'car'],
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
}, { timestamps: true })

const Rider = mongoose.model('Rider', riderSchema)

export default Rider
