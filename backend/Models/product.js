import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  workerId: {
    type: String,
    required: true,
    trim: true,
  },
  productId: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  productName: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  availableQuantity: {
    type: Number,
    required: true,
    min: 0,
    validate: Number.isInteger,
  },
  productDescription: {
    type: String,
    required: true,
    trim: true,
  },
})

const Product = mongoose.model('Product', productSchema)

export default Product