import Product from '../models/Product.js'

export async function productController(req, res) {
  try {
    const {
      workerId,
      productId,
      category,
      productName,
      price,
      availableQuantity,
      productDescription,
    } = req.body

    const requiredFields = {
      workerId,
      productId,
      category,
      productName,
      price,
      availableQuantity,
      productDescription,
    }

    const missingField = Object.entries(requiredFields).find(
      ([, value]) => !String(value ?? '').trim()
    )

    if (missingField) {
      return res.status(400).json({
        message: `${missingField[0]} is required.`,
      })
    }

    const product = await Product.create({
      workerId: workerId.trim(),
      productId: productId.trim(),
      category: category.trim(),
      productName: productName.trim(),
      price: Number(price),
      availableQuantity: Number(availableQuantity),
      productDescription: productDescription.trim(),
    })

    return res.status(201).json({
      message: 'Product saved successfully!',
      product,
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'This product ID already exists.',
      })
    }

    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        message: error.message,
      })
    }

    console.error('Product save error:', error.message)

    return res.status(500).json({
      message: 'Failed to save product.',
    })
  }
}