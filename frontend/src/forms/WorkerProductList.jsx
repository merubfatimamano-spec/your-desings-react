import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import productCategories from '../constants/productCategories.js'
import { fetchProducts } from '../services/api.js'

const uploadBaseUrl = `${(import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')}/uploads/`

export default function WorkerProductList({ adminView = false }) {
  const [category, setCategory] = useState('')
  const [enteredWorkerId, setEnteredWorkerId] = useState('')
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [verifiedWorkerId, setVerifiedWorkerId] = useState('')
  const { state } = useLocation()
  const workerId = adminView ? enteredWorkerId.trim() : state?.workerId

  useEffect(() => {
    setProducts([])
    setError('')
    setCategory('')
    setVerifiedWorkerId('')

    if (!workerId) {
      setIsLoading(false)
      return undefined
    }

    const controller = new AbortController()
    setIsLoading(true)
    const timeout = window.setTimeout(async () => {
      try {
        const { data } = await fetchProducts(workerId, controller.signal)
        setProducts(data.products || [])
        setVerifiedWorkerId(workerId)
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.response?.data?.message || requestError.message || 'Unable to load products.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }, adminView ? 400 : 0)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [adminView, workerId])

  const visibleProducts = products.filter((product) => (
    !category || product.category === category
  ))

  const listContent = (
    <section className={adminView ? 'admin-list-panel' : 'product-form-card'}>
      <div className={adminView ? 'admin-list-content' : 'product-form-content'}>
        <p className="eyebrow">{adminView ? 'Administration' : 'Inventory'}</p>
        <h1>{adminView ? 'Product list' : 'Your product list'}</h1>
        <p className="product-form-copy">
          {adminView
            ? 'Enter a worker ID to verify the worker and view their products.'
            : 'Choose a category to view your products.'}
        </p>

        {adminView && (
          <div className="product-field">
            <label htmlFor="admin-worker-id">Worker ID</label>
            <input
              id="admin-worker-id"
              type="text"
              value={enteredWorkerId}
              onChange={(event) => setEnteredWorkerId(event.target.value)}
              placeholder="Enter worker ID"
              autoComplete="off"
            />
            {isLoading && <span className="worker-product-list-state" role="status">Checking worker ID...</span>}
            {!isLoading && error && <span className="form-error" role="alert">{error}</span>}
            {!workerId && <span className="product-form-copy">Start typing a worker ID to check it.</span>}
          </div>
        )}

        {(!adminView || verifiedWorkerId === workerId) && (
          <div className="product-field">
            <label htmlFor={adminView ? 'admin-product-category' : 'worker-product-category'}>Category</label>
            <select
              id={adminView ? 'admin-product-category' : 'worker-product-category'}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              disabled={isLoading || Boolean(error)}
            >
              <option value="">All categories</option>
              {productCategories.map((productCategory) => (
                <option key={productCategory} value={productCategory}>
                  {productCategory}
                </option>
              ))}
            </select>
          </div>
        )}

        {!adminView && isLoading && <p className="worker-product-list-state" role="status">Loading products...</p>}
        {!adminView && error && <p className="form-error" role="alert">{error}</p>}
        {!isLoading && !error && verifiedWorkerId === workerId && visibleProducts.length === 0 && (
          <p className="worker-product-list-state" role="status">No products found for this worker.</p>
        )}
        {!isLoading && !error && visibleProducts.length > 0 &&
          (!adminView || verifiedWorkerId === workerId) && (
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
