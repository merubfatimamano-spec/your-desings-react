import dns from 'node:dns'
import mongoose from 'mongoose'
dns.setServers(['8.8.8.8', '1.1.1.1'])


const connectDB = async () => {
  try {
    await mongoose.connect(
      'mongodb+srv://merubfatimamano_db_user:Me12Me12@cluster0.fe603yn.mongodb.net/yourdesigns'
    )

    console.log('MongoDB Atlas connected successfully')
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    throw error
  }
}


export default connectDB
