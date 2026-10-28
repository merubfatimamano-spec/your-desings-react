import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import productCategories from '../constants/productCategories.js'
import { fetchProducts } from '../services/api.js'

const uploadBaseUrl = 'http://localhost:3000/uploads/'

export default function WorkerProductList({ adminView = false }) {
  const [category, setCategory] = useState('')
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const { state } = useLocation()
  const workerId = state?.workerId

  useEffect(() => {
    let isMounted = true

    async function loadProducts() {
      try {
        const { data } = await fetchProducts()
        if (isMounted) {
          setProducts(data.products || [])
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.response?.data?.message || requestError.message || 'Unable to load products.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      isMounted = false
    }
  }, [])

  const visibleProducts = products.filter((product) => (
    (!category || product.category === category) &&
    (adminView || (workerId && product.workerId === workerId))
  ))

  const listContent = (
    <section className={adminView ? 'admin-list-panel' : 'product-form-card'}>
      <div className={adminView ? 'admin-list-content' : 'product-form-content'}>
        <p className="eyebrow">{adminView ? 'Administration' : 'Inventory'}</p>
        <h1>{adminView ? 'Product list' : 'Your product list'}</h1>
        <p className="product-form-copy">
          {adminView ? 'Browse products from all categories.' : 'Choose a category to view products.'}
        </p>

        <div className="product-field">
          <label htmlFor={adminView ? 'admin-product-category' : 'worker-product-category'}>Category</label>
          <select
            id={adminView ? 'admin-product-category' : 'worker-product-category'}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {productCategories.map((productCategory) => (
              <option key={productCategory} value={productCategory}>
                {productCategory}
              </option>
            ))}
          </select>
        </div>

        {isLoading && <p className="worker-product-list-state" role="status">Loading products...</p>}
        {!isLoading && error && <p className="form-error" role="alert">{error}</p>}
        {!isLoading && !error && visibleProducts.length === 0 && (
          <p className="worker-product-list-state" role="status">No products found.</p>
        )}
        {!isLoading && !error && visibleProducts.length > 0 && (
          <div className="product-list-grid">
            {visibleProducts.map((product) => (
              <article className="product-list-card" key={product._id}>
                {product.productImages?.[0] && (
                  <img
                    className="product-list-image"
                    src={product.productImages[0].startsWith('http')
                      ? product.productImages[0]
                      : `${uploadBaseUrl}${encodeURIComponent(product.productImages[0])}`}
                    alt={product.productName}
                  />
                )}
                <div className="product-list-details">
                  <h2>{product.productName}</h2>
                  <p>{product.productDescription}</p>
                  <dl>
                    <div><dt>Category</dt><dd>{product.category}</dd></div>
                    {product.price !== undefined && <div><dt>Price</dt><dd>PKR {product.price}</dd></div>}
                    {product.availableQuantity !== undefined && <div><dt>Quantity</dt><dd>{product.availableQuantity}</dd></div>}
                    <div><dt>Uploaded by</dt><dd>{product.workerName || 'Unknown worker'}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      </section>
  )

  return adminView ? listContent : (
    <main className="add-product-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/worker/dashboard">Back to product dashboard</Link>
      </header>
      {listContent}
    </main>
  )
}
