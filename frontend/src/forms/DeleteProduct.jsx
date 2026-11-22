import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import productCategories from '../constants/productCategories.js'
import { deleteProduct } from '../services/api.js'

const deleteProductSchema = z.object({
  workerId: z.string().trim().min(1, 'Worker ID is required'),
  password: z.string().min(1, 'Password is required'),
  productId: z
    .string()
    .trim()
    .min(1, 'Product ID is required')
    .max(20, 'Product ID must be at most 20 characters'),
  category: z.string().min(1, 'Category is required'),
})

export default function DeleteProduct() {
  const [notice, setNotice] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(deleteProductSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  })

  async function submitProduct(data) {
    setNotice('')
    setSubmitError('')
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    setIsSubmitting(true)
    try {
      const { data: result } = await deleteProduct(data)
      setNotice(result.message || 'Product deleted successfully.')
    } catch (error) {
      setSubmitError(error.response?.data?.message || error.message || 'Unable to delete product.')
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
          <h1>Delete product</h1>
          <p className="product-form-copy">Confirm your worker account and enter the product details to delete your product.</p>

          <form onSubmit={handleSubmit(submitProduct)} noValidate>
            <div className="product-field">
              <label htmlFor="delete-worker-id">Worker ID</label>
              <input
                id="delete-worker-id"
                type="text"
                placeholder="Enter your worker ID"
                aria-invalid={Boolean(errors.workerId)}
                aria-describedby={errors.workerId ? 'delete-worker-id-error' : undefined}
                {...register('workerId')}
              />
              {errors.workerId && (
                <span className="form-error" id="delete-worker-id-error" role="alert">
                  {errors.workerId.message}
                </span>
              )}
            </div>
            <div className="product-field">
              <label htmlFor="delete-worker-password">Worker password</label>
              <input
                id="delete-worker-password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your worker password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'delete-worker-password-error' : undefined}
                {...register('password')}
              />
              {errors.password && (
                <span className="form-error" id="delete-worker-password-error" role="alert">
                  {errors.password.message}
                </span>
              )}
            </div>
            <div className="product-field">
              <label htmlFor="delete-product-id">Product ID</label>
              <input
                id="delete-product-id"
                type="text"
                placeholder="Enter product ID"
                aria-invalid={Boolean(errors.productId)}
                aria-describedby={errors.productId ? 'delete-product-id-error' : undefined}
                {...register('productId')}
              />
              {errors.productId && (
                <span className="form-error" id="delete-product-id-error" role="alert">
                  {errors.productId.message}
                </span>
              )}
            </div>

            <div className="product-field">
              <label htmlFor="delete-product-category">Category</label>
              <select
                id="delete-product-category"
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? 'delete-product-category-error' : undefined}
                {...register('category')}
              >
                <option value="">Choose a category</option>
                {productCategories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              {errors.category && (
                <span className="form-error" id="delete-product-category-error" role="alert">
                  {errors.category.message}
                </span>
              )}
            </div>

            {notice && <p className="form-notice" role="status">{notice}</p>}
            {submitError && <p className="form-error" role="alert">{submitError}</p>}
            <button className="product-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Deleting product...' : 'Delete product'}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
