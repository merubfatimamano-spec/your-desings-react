import mongoose from 'mongoose'

const productCategories = [
  'Women Wear',
  'Hand Embroidery',
  'Men’s Wear',
  'Western Wear',
  'Bridal and Groom',
]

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
    enum: productCategories,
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
  productImages: {
    type: [String],
    default: [],
  },
})

const Product = mongoose.model('Product', productSchema)

export default Product