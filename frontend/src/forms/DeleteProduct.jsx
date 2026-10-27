import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import productCategories from '../constants/productCategories.js'

const deleteProductSchema = z.object({
  productId: z
    .string()
    .trim()
    .min(1, 'Product ID is required')
    .max(20, 'Product ID must be at most 20 characters'),
  category: z.string().min(1, 'Category is required'),
})

export default function DeleteProduct() {
  const [notice, setNotice] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(deleteProductSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  })

  function submitProduct() {
    setNotice('This frontend form does not delete products.')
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
          <p className="product-form-copy">Enter the product details to prepare a deletion request.</p>

          <form onSubmit={handleSubmit(submitProduct)} noValidate>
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
            <button className="product-submit" type="submit">Delete product</button>
          </form>
        </div>
      </section>
    </main>
  )
}
