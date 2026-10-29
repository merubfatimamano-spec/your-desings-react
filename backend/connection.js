import mongoose from 'mongoose'

const mongoUri = 'mongodb+srv://merubfatimamano_db_user:Me12Me12@cluster0.fe603yn.mongodb.net/yourdesigns'

const connectDB = async () => {
  try {
    if (mongoUri.includes('<db_password>')) {
      throw new Error('Replace <db_password> in connection.js with your MongoDB database password.')
    }

    await mongoose.connect(mongoUri)
    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    throw error
  }
}

export default connectDB
