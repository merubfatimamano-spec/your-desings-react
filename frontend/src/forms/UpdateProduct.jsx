import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import productCategories from '../constants/productCategories.js'
import { updateProduct } from '../services/api.js'

const updateProductSchema = z.object({
  workerId: z.string().trim().min(1, 'Worker ID is required'),
  productId: z
    .string()
    .trim()
    .min(1, 'Product ID is required')
    .max(20, 'Product ID must be at most 20 characters'),
  category: z.string().min(1, 'Category is required'),
  price: z.string().trim().min(1, 'Price is required').regex(/^\d+(\.\d{1,2})?$/, 'Enter a valid price'),
  availableQuantity: z.string().trim().min(1, 'Available quantity is required').regex(/^\d+$/, 'Enter a whole number'),
  productName: z
    .string()
    .trim()
    .min(2, 'Product name must be at least 2 characters')
    .max(80, 'Product name must be at most 80 characters'),
  productDescription: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be at most 500 characters'),
  productImages: z
    .any()
    .refine((files) => files?.length > 0, 'At least one image is required'),
})

export default function UpdateProduct() {
  const [notice, setNotice] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(updateProductSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  })

  async function submitProduct(data) {
    setNotice('')
    setSubmitError('')
    setIsSubmitting(true)
    try {
      const { data: result } = await updateProduct(data)
      setNotice(result.message || 'Product updated successfully.')
    } catch (error) {
      setSubmitError(error.response?.data?.message || error.message || 'Unable to update product.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="add-product-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/worker/dashboard">Back to product dashboard</Link>
      </header>
      <section className="product-form-card">
        <div className="product-form-content">
          <p className="eyebrow">Inventory</p>
          <h1>Update product</h1>
          <p className="product-form-copy">Enter the product ID and the product information to update.</p>

          <form onSubmit={handleSubmit(submitProduct)} noValidate>
            <div className="product-field">
              <label htmlFor="update-worker-id">Worker ID</label>
              <input
                id="update-worker-id"
                type="text"
                placeholder="Enter your worker ID"
                aria-invalid={Boolean(errors.workerId)}
                aria-describedby={errors.workerId ? 'update-worker-id-error' : undefined}
                {...register('workerId')}
              />
              {errors.workerId && (
                <span className="form-error" id="update-worker-id-error" role="alert">
                  {errors.workerId.message}
                </span>
              )}
            </div>

            <div className="product-field">
              <label htmlFor="update-product-id">Product ID</label>
              <input
                id="update-product-id"
                type="text"
                placeholder="Enter product ID"
                aria-invalid={Boolean(errors.productId)}
                aria-describedby={errors.productId ? 'update-product-id-error' : undefined}
                {...register('productId')}
              />
              {errors.productId && (
                <span className="form-error" id="update-product-id-error" role="alert">
                  {errors.productId.message}
                </span>
              )}
            </div>

            <div className="product-field">
              <label htmlFor="update-product-category">Category</label>
              <select
                id="update-product-category"
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? 'update-product-category-error' : undefined}
                {...register('category')}
              >
                <option value="">Choose a category</option>
                {productCategories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              {errors.category && (
                <span className="form-error" id="update-product-category-error" role="alert">
                  {errors.category.message}
                </span>
              )}
            </div>

            <div className="product-field">
              <label htmlFor="update-product-name">Product name</label>
              <input
                id="update-product-name"
                type="text"
                placeholder="Enter product name"
                aria-invalid={Boolean(errors.productName)}
                aria-describedby={errors.productName ? 'update-product-name-error' : undefined}
                {...register('productName')}
              />
              {errors.productName && (
                <span className="form-error" id="update-product-name-error" role="alert">
                  {errors.productName.message}
                </span>
              )}
            </div>

            <div className="product-field">
              <label htmlFor="update-price">Price (PKR)</label>
              <input
                id="update-price"
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter product price"
                aria-invalid={Boolean(errors.price)}
                aria-describedby={errors.price ? 'update-price-error' : undefined}
                {...register('price')}
              />
              {errors.price && (
                <span className="form-error" id="update-price-error" role="alert">
                  {errors.price.message}
                </span>
              )}
            </div>

            <div className="product-field">
              <label htmlFor="update-available-quantity">Available quantity</label>
              <input
                id="update-available-quantity"
                type="number"
                min="0"
                step="1"
                placeholder="Enter available quantity"
                aria-invalid={Boolean(errors.availableQuantity)}
                aria-describedby={errors.availableQuantity ? 'update-available-quantity-error' : undefined}
                {...register('availableQuantity')}
              />
              {errors.availableQuantity && (
                <span className="form-error" id="update-available-quantity-error" role="alert">
                  {errors.availableQuantity.message}
                </span>
              )}
            </div>

            <div className="product-field">
              <label htmlFor="update-product-description">Product description</label>
              <textarea
                id="update-product-description"
                rows={4}
                placeholder="Describe materials, size, or other product details"
                aria-invalid={Boolean(errors.productDescription)}
                aria-describedby={errors.productDescription ? 'update-product-description-error' : undefined}
                {...register('productDescription')}
              />
              {errors.productDescription && (
                <span className="form-error" id="update-product-description-error" role="alert">
                  {errors.productDescription.message}
                </span>
              )}
            </div>

            <div className="product-field">
              <label htmlFor="update-product-images">Product images</label>
              <input
                id="update-product-images"
                type="file"
                accept="image/*"
                multiple
                aria-invalid={Boolean(errors.productImages)}
                aria-describedby={errors.productImages ? 'update-product-images-error' : undefined}
                {...register('productImages')}
              />
              {errors.productImages && (
                <span className="form-error" id="update-product-images-error" role="alert">
                  {errors.productImages.message}
                </span>
              )}
            </div>

            {notice && <p className="form-notice" role="status">{notice}</p>}
            {submitError && <p className="form-error" role="alert">{submitError}</p>}
            <button className="product-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Updating product...' : 'Update product'}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
