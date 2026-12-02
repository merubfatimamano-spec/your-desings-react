
import Product from '../Models/product.js'
import Worker from '../Models/worker.js'

const productCategories = [
  'Women Wear',
  'Hand Embroidery',
  'Men’s Wear',
  'Western Wear',
  'Bridal and Groom',
]

export async function getProducts(req, res) {
  try {
    const workerId = req.query.workerId
    const category = req.query.category
    let productFilter = {}

    if (category !== undefined) {
      if (typeof category !== 'string' || !productCategories.includes(category)) {
        return res.status(400).json({ message: 'Choose a valid product category.' })
      }

      productFilter.category = category
    }

    if (workerId !== undefined) {
      if (typeof workerId !== 'string' || !workerId.trim()) {
        return res.status(400).json({ message: 'Enter a valid worker ID.' })
      }

      const worker = await Worker.findOne({ workerId: workerId.trim() }).select('workerId')
      if (!worker) {
        return res.status(404).json({
          message: 'No such worker found. Please enter a valid worker ID.',
        })
      }

      productFilter.workerId = worker.workerId
    }

    const products = await Product.find(productFilter).sort({ _id: -1 }).lean()
    const workerIds = [...new Set(products.map((product) => product.workerId).filter(Boolean))]
    const workers = await Worker.find({ workerId: { $in: workerIds } })
      .select('workerId name')
      .lean()
    const workerNames = new Map(workers.map((worker) => [worker.workerId, worker.name]))

    return res.status(200).json({
      products: products.map((product) => ({
        ...product,
        workerName: workerNames.get(product.workerId) || 'Unknown worker',
      })),
    })
  } catch (error) {
    console.error('Product list error:', error.message)
    return res.status(500).json({ message: 'Failed to load products.' })
  }
}

export async function productController(req, res) {
  try {
    const {
      productId,
      category,
      productName,
      price,
      availableQuantity,
      productDescription,
    } = req.body || {}

    const workerId = req.user.workerId

    if (typeof workerId !== 'string' || !workerId.trim()) {
      return res.status(401).json({ message: 'Worker authentication is invalid.' })
    }

    const textFields = { productId, category, productName, productDescription }
    const invalidTextField = Object.entries(textFields).find(
      ([, value]) => typeof value !== 'string' || !value.trim()
    )

    if (invalidTextField) {
      return res.status(400).json({
        message: `${invalidTextField[0]} is required.`,
      })
    }

    if (![price, availableQuantity].every((value) => (
      typeof value === 'string' || typeof value === 'number'
    )) || !String(price).trim() || !String(availableQuantity).trim()) {
      return res.status(400).json({ message: 'Price and quantity are required.' })
    }

    if (!productCategories.includes(category.trim())) {
      return res.status(400).json({ message: 'Choose a valid product category.' })
    }

    const numericPrice = Number(price)
    const numericQuantity = Number(availableQuantity)

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ message: 'Enter a valid product price.' })
    }

    if (!Number.isInteger(numericQuantity) || numericQuantity < 0) {
      return res.status(400).json({ message: 'Enter a valid whole quantity.' })
    }

    if (productId.trim().length > 20) {
      return res.status(400).json({ message: 'Product ID must be at most 20 characters.' })
    }

    if (productName.trim().length < 2 || productName.trim().length > 80) {
      return res.status(400).json({ message: 'Product name must be between 2 and 80 characters.' })
    }

    if (productDescription.trim().length < 10 || productDescription.trim().length > 500) {
      return res.status(400).json({ message: 'Product description must be between 10 and 500 characters.' })
    }

    if (!req.files?.length) {
      return res.status(400).json({ message: 'At least one product image is required.' })
    }

    const worker = await Worker.findOne({ workerId: workerId.trim() }).select('workerId')

    if (!worker) {
      return res.status(404).json({
        message: 'No such worker found. Please enter a valid worker ID.',
      })
    }

    const product = await Product.create({
      workerId: worker.workerId,
      productId: productId.trim(),
      category: category.trim(),
      productName: productName.trim(),
      price: numericPrice,
      availableQuantity: numericQuantity,
      productDescription: productDescription.trim(),
      productImages: (req.files || []).map((file) => file.filename),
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
        message: 'Product details are invalid.',
      })
    }

    console.error('Product save error:', error.message)

    return res.status(500).json({
      message: 'Failed to save product.',
    })
  }
}

export async function updateProduct(req, res) {
  const { category, productName, price, availableQuantity, productDescription } = req.body || {}
  const workerId = req.user.workerId
  const productId = req.params.productId

  if (typeof workerId !== 'string' || !workerId.trim()) {
    return res.status(401).json({ message: 'Worker authentication is invalid.' })
  }

  if ([category, productName, productDescription, productId]
    .some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Complete all required product fields.' })
  }

  const numericPrice = Number(price)
  const numericQuantity = Number(availableQuantity)

  if (!productCategories.includes(category.trim())) {
    return res.status(400).json({ message: 'Choose a valid product category.' })
  }

  if (!Number.isFinite(numericPrice) || numericPrice < 0 ||
      !Number.isInteger(numericQuantity) || numericQuantity < 0) {
    return res.status(400).json({ message: 'Enter a valid price and whole quantity.' })
  }

  if (productName.trim().length < 2 || productName.trim().length > 80 ||
      productDescription.trim().length < 10 || productDescription.trim().length > 500) {
    return res.status(400).json({ message: 'Product name or description length is invalid.' })
  }

  try {
    const worker = await Worker.findOne({ workerId: workerId.trim() }).select('workerId')
    if (!worker) {
      return res.status(404).json({ message: 'No such worker found. Please enter a valid worker ID.' })
    }

    const changes = {
      category: category.trim(),
      productName: productName.trim(),
      price: numericPrice,
      availableQuantity: numericQuantity,
      productDescription: productDescription.trim(),
    }

    if (req.files?.length) {
      changes.productImages = req.files.map((file) => file.filename)
    }

    const product = await Product.findOneAndUpdate(
      { productId: productId.trim(), workerId: worker.workerId },
      changes,
      { new: true, runValidators: true },
    )

    if (!product) {
      return res.status(404).json({ message: 'Product not found for this worker.' })
    }

    return res.status(200).json({ message: 'Product updated successfully.', product })
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: 'Product details are invalid.' })
    }
    console.error('Product update error:', error.message)
    return res.status(500).json({ message: 'Failed to update product.' })
  }
}

export async function deleteProduct(req, res) {
  const { category } = req.body || {}
  const workerId = req.user.workerId
  const productId = req.params.productId

  if (typeof workerId !== 'string' || !workerId.trim()) {
    return res.status(401).json({ message: 'Worker authentication is invalid.' })
  }

  if ([category, productId]
    .some((value) => typeof value !== 'string' || !value.trim())) {
    return res.status(400).json({ message: 'Product ID and category are required.' })
  }

  if (!productCategories.includes(category.trim())) {
    return res.status(400).json({ message: 'Choose a valid product category.' })
  }

  try {
    const product = await Product.findOneAndDelete({
      productId: productId.trim(),
      workerId: workerId.trim(),
      category: category.trim(),
    })

    if (!product) {
      return res.status(404).json({ message: 'Product not found for this worker and category.' })
    }

    return res.status(200).json({ message: 'Product deleted successfully.' })
  } catch (error) {
    console.error('Product delete error:', error.message)
    return res.status(500).json({ message: 'Failed to delete product.' })
  }
}
