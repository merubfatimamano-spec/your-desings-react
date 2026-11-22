import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { getProductCategoryFromSlug } from '../constants/productCategories.js'
import { fetchProducts, getApiErrorMessage } from '../services/api.js'

const uploadBaseUrl = `${(import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')}/uploads/`

export default function CategoryPage() {
  const { categorySlug } = useParams()
  const category = getProductCategoryFromSlug(categorySlug)
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(Boolean(category))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!category) {
      setProducts([])
      setIsLoading(false)
      return undefined
    }

    const controller = new AbortController()
    setProducts([])
    setError('')
    setIsLoading(true)

    fetchProducts(undefined, controller.signal, category)
      .then(({ data }) => {
        if (!Array.isArray(data.products)) {
          throw new Error('The server returned an invalid product list.')
        }
        setProducts(data.products.filter((product) => product.category === category))
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(getApiErrorMessage(requestError, 'Unable to load products.'))
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      })

    return () => controller.abort()
  }, [category])

  return (
    <>
      <Navbar />
      <main className="section">
        <div className="container">
          {category ? (
            <>
              <p className="eyebrow">Collection</p>
              <h1 className="section-title">{category}</h1>
              {isLoading && <p className="category-products-state" role="status">Loading products...</p>}
              {!isLoading && error && <p className="form-error" role="alert">{error}</p>}
              {!isLoading && !error && products.length === 0 && (
                <p className="category-products-state" role="status">No products in this category yet.</p>
              )}
              {!isLoading && !error && products.length > 0 && (
                <div className="product-list-grid">
                  {products.map((product) => (
                    <article className="product-list-card" key={product._id}>
                      <img
                        className="product-list-image"
                        src={product.productImages?.[0]
                          ? (product.productImages[0].startsWith('http')
                            ? product.productImages[0]
                            : `${uploadBaseUrl}${encodeURIComponent(product.productImages[0])}`)
                          : undefined}
                        alt={product.productName}
                      />
                      <div className="product-list-details">
                        <h2>{product.productName}</h2>
                        <p>{product.productDescription}</p>
                        <Link className="category-view-button" to="/customer">
                          Start Designing
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <p className="eyebrow">Collection</p>
              <h1 className="section-title">Category not found</h1>
              <p className="section-copy">Choose one of our collections to browse products.</p>
              <Link className="category-view-button" to="/#collections">Browse collections</Link>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
