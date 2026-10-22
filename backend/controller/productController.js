export function productController(req, res) {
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
  const missingField = Object.entries(requiredFields).find(([, value]) => !String(value ?? '').trim())

  if (missingField) {
    res.status(400).json({ message: `${missingField[0]} is required.` })
    return
  }

  if (!req.files?.length) {
    res.status(400).json({ message: 'At least one product image is required.' })
    return
  }

  const product = {
    workerId: workerId.trim(),
    productId: productId.trim(),
    category,
    productName: productName.trim(),
    price: Number(price),
    availableQuantity: Number(availableQuantity),
    productDescription: productDescription.trim(),
    imageCount: req.files.length,
  }

  if (!Number.isFinite(product.price) || product.price < 0) {
    res.status(400).json({ message: 'Price must be a valid non-negative number.' })
    return
  }

  if (!Number.isInteger(product.availableQuantity) || product.availableQuantity < 0) {
    res.status(400).json({ message: 'Available quantity must be a non-negative whole number.' })
    return
  }

  res.status(201).json({
    message: 'Product received successfully. It is not saved because the database is not connected yet.',
    product,
  })
}
