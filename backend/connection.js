
import mongoose from 'mongoose'
const mongoUri = 'mongodb+srv://merubfatimamano_db_user:Me12Me12@cluster0.fe603yn.mongodb.net/yourdesigns?retryWrites=true&w=majority'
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
