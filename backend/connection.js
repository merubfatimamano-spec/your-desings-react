
import mongoose from 'mongoose'
const mongoUri = process.env.MONGODB_URI
const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri, {
      dbName: 'yourdesigns',
    })

    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  }
}

export default connectDB
