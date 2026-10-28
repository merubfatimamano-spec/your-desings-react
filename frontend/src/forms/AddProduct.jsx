import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { addProductAxiosFunction } from '../services/api.js'
import productCategories from '../constants/productCategories.js'

const productSchema = z.object({
  workerId: z.string().trim().min(1, 'Worker ID is required'),
  productId: z
    .string().trim()
    .min(1, 'Product ID is required')
    .max(20, 'Product ID must be at most 20 characters'),
  category: z.string().min(1, 'Category is required'),
  price: z.string().trim().min(1, 'Price is required').regex(/^\d+(\.\d{1,2})?$/, 'Enter a valid price'),
  availableQuantity: z.string().trim().min(1, 'Available quantity is required').regex(/^\d+$/, 'Enter a whole number'),
  productName: z
    .string().trim()
    .min(2, 'Product name must be at least 2 characters')
    .max(80, 'Product name must be at most 80 characters'),
  productDescription: z
    .string().trim()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be at most 500 characters'),
  productImages: z
    .any()
    .refine((files) => files?.length > 0, 'At least one image is required'),
})

export default function AddProduct({ embedded = false }) {
  const [notice, setNotice] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  })

  async function submitProduct(data) {
    setNotice('')
    setSubmitError('')
    setIsSubmitting(true)

    const formData = new FormData()
    formData.append('workerId', data.workerId)
    formData.append('productId', data.productId)
    formData.append('category', data.category)
    formData.append('productName', data.productName)
    formData.append('price', data.price)
    formData.append('availableQuantity', data.availableQuantity)
    formData.append('productDescription', data.productDescription)
    Array.from(data.productImages).forEach((image) => {
      formData.append('productImages', image)
    })

    try {
      const response = await addProductAxiosFunction(formData)
      if (response.status < 200 || response.status >= 300) {
        throw new Error('Unable to submit the product.')
      }
      const result = response.data
      setNotice(result.message || 'Product added successfully.')
      reset()
    } catch (error) {
      setSubmitError(
        error.response?.data?.message || error.message || 'Unable to submit the product.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const formCard = (
    <section id={embedded ? 'add-product' : undefined} className={embedded ? 'product-form-card product-form-card-embedded' : 'product-form-card'}>
      <div className="product-form-content">
        <p className="eyebrow">Inventory</p>
        <h1>Add product</h1>
        <p className="product-form-copy">Verify your worker details and enter the product information.</p>

        <form onSubmit={handleSubmit(submitProduct)} noValidate>
          <div className="product-field">
            <label htmlFor="workerId">Worker ID</label>
            <input id="workerId" type="text" placeholder="Enter your worker ID" aria-invalid={Boolean(errors.workerId)} aria-describedby={errors.workerId ? 'workerId-error' : undefined} {...register('workerId')} />
            {errors.workerId && <span className="form-error" id="workerId-error" role="alert">{errors.workerId.message}</span>}
          </div>

          <div className="product-field">
            <label htmlFor="productId">Product ID</label>
            <input
              id="productId"
              type="text"
              placeholder="Enter product ID"
              aria-invalid={Boolean(errors.productId)}
              aria-describedby={errors.productId ? 'productId-error' : undefined}
              {...register('productId')}
            />
            {errors.productId && (
              <span className="form-error" id="productId-error" role="alert">
                {errors.productId.message}
              </span>
            )}
          </div>

          <div className="product-field">
            <label htmlFor="category">Category</label>
            <select id="category" aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? 'category-error' : undefined} {...register('category')}>
              <option value="">Choose a category</option>
              {productCategories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
            {errors.category && <span className="form-error" id="category-error" role="alert">{errors.category.message}</span>}
          </div>

          <div className="product-field">
            <label htmlFor="productName">Product name</label>
            <input
              id="productName"
              type="text"
              placeholder="Enter product name"
              aria-invalid={Boolean(errors.productName)}
              aria-describedby={errors.productName ? 'productName-error' : undefined}
              {...register('productName')}
            />
            {errors.productName && (
              <span className="form-error" id="productName-error" role="alert">
                {errors.productName.message}
              </span>
            )}
          </div>

          <div className="product-field">
            <label htmlFor="price">Price (PKR)</label>
            <input id="price" type="number" min="0" step="0.01" placeholder="Enter product price" aria-invalid={Boolean(errors.price)} aria-describedby={errors.price ? 'price-error' : undefined} {...register('price')} />
            {errors.price && <span className="form-error" id="price-error" role="alert">{errors.price.message}</span>}
          </div>

          <div className="product-field">
            <label htmlFor="availableQuantity">Available quantity</label>
            <input id="availableQuantity" type="number" min="0" step="1" placeholder="Enter available quantity" aria-invalid={Boolean(errors.availableQuantity)} aria-describedby={errors.availableQuantity ? 'availableQuantity-error' : undefined} {...register('availableQuantity')} />
            {errors.availableQuantity && <span className="form-error" id="availableQuantity-error" role="alert">{errors.availableQuantity.message}</span>}
          </div>

          <div className="product-field">
            <label htmlFor="productDescription">Product description</label>
            <textarea
              id="productDescription"
              rows={4}
              placeholder="Describe materials, size, or other product details"
              aria-invalid={Boolean(errors.productDescription)}
              aria-describedby={
                errors.productDescription ? 'productDescription-error' : undefined
              }
              {...register('productDescription')}
            />
            {errors.productDescription && (
              <span
                className="form-error"
                id="productDescription-error"
                role="alert"
              >
                {errors.productDescription.message}
              </span>
            )}
          </div>

          <div className="product-field">
            <label htmlFor="productImages">Product images</label>
            <input
              id="productImages"
              type="file"
              accept="image/*"
              multiple
              aria-invalid={Boolean(errors.productImages)}
              aria-describedby={errors.productImages ? 'productImages-error' : undefined}
              {...register('productImages')}
            />
            {errors.productImages && (
              <span className="form-error" id="productImages-error" role="alert">
                {errors.productImages.message}
              </span>
            )}
          </div>

          {notice && <p className="form-notice" role="status">{notice}</p>}
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          <button className="product-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Adding product...' : 'Add product'}
          </button>
        </form>
      </div>
    </section>
  )

  return embedded ? (
    <div className="worker-product-embedded">{formCard}</div>
  ) : (
    <main className="add-product-page">
      {!embedded && (
        <header className="login-header">
          <Link className="brand" to="/">Your Designs</Link>
          <Link className="back-link" to="/worker/dashboard">Back to worker dashboard</Link>
        </header>
      )}
      {formCard}
    </main>
  )
}
