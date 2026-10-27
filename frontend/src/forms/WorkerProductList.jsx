import { useState } from 'react'
import { Link } from 'react-router-dom'
import productCategories from '../constants/productCategories.js'

export default function WorkerProductList() {
  const [category, setCategory] = useState('')

  return (
    <main className="add-product-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/worker/dashboard">Back to product dashboard</Link>
      </header>
      <section className="product-form-card">
        <div className="product-form-content">
          <p className="eyebrow">Inventory</p>
          <h1>Your product list</h1>
          <p className="product-form-copy">Choose a category to view your products.</p>

          <div className="product-field">
            <label htmlFor="worker-product-category">Category</label>
            <select
              id="worker-product-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">Choose a category</option>
              {productCategories.map((productCategory) => (
                <option key={productCategory} value={productCategory}>
                  {productCategory}
                </option>
              ))}
            </select>
          </div>

          {category && (
            <div className="worker-product-list-state" role="status">
              <p>No products found in this category.</p>
              <p>Product data is not connected on this frontend page.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
