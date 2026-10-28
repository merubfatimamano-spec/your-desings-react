import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { fetchRiders, fetchWorkers } from '../services/api.js'
import WorkerProductList from './WorkerProductList.jsx'

const viewOptions = [
  ['Product List', '/admin/view/products'],
  ['Workers List', '/admin/view/workers'],
  ['Riders List', '/admin/view/riders'],
]

const viewTitles = {
  products: 'Product List',
  workers: 'Workers List',
  riders: 'Riders List',
}

export default function AdminView() {
  const { section } = useParams()
  const [records, setRecords] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!viewTitles[section] || section === 'products') {
      return undefined
    }

    let isMounted = true
    const loadRecords = section === 'workers' ? fetchWorkers : fetchRiders
    const recordKey = section === 'workers' ? 'workers' : 'riders'

    setRecords([])
    setError('')
    setIsLoading(true)

    loadRecords()
      .then(({ data }) => {
        if (isMounted) {
          setRecords(data[recordKey] || [])
        }
      })
      .catch((requestError) => {
        if (isMounted) {
          setError(requestError.response?.data?.message || requestError.message || `Unable to load ${section}.`)
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [section])

  if (!viewTitles[section]) {
    return <Navigate to="/admin/view/products" replace />
  }

  return (
    <main className="admin-view-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/admin">Back to admin dashboard</Link>
      </header>
      <section className="admin-heading container">
        <p className="eyebrow">Administration</p>
        <h1 className="section-title">View records</h1>
        <p className="section-copy">Browse products, workers and riders stored in the database.</p>
      </section>
      <nav className="container admin-view-nav" aria-label="Admin records">
        {viewOptions.map(([label, path]) => (
          <Link
            className={path.endsWith(section) ? 'admin-view-link active' : 'admin-view-link'}
            key={path}
            to={path}
            aria-current={path.endsWith(section) ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      {section === 'products' ? (
        <WorkerProductList adminView />
      ) : (
        <section className="admin-list-panel">
          <div className="admin-list-content">
            <p className="eyebrow">Administration</p>
            <h1>{viewTitles[section]}</h1>
            {isLoading && <p className="admin-list-state" role="status">Loading {section}...</p>}
            {!isLoading && error && <p className="form-error" role="alert">{error}</p>}
            {!isLoading && !error && records.length === 0 && (
              <p className="admin-list-state" role="status">No {section} found.</p>
            )}
            {!isLoading && !error && records.length > 0 && (
              <div className="admin-record-grid">
                {records.map((record) => (
                  <article className="admin-record-card" key={record._id}>
                    <h2>{record.name}</h2>
                    <dl>
                      {section === 'workers' ? (
                        <>
                          <div><dt>Worker ID</dt><dd>{record.workerId}</dd></div>
                          <div><dt>Work category</dt><dd>{record.category}</dd></div>
                          <div><dt>Experience</dt><dd>{record.experience}</dd></div>
                        </>
                      ) : (
                        <>
                          <div><dt>Rider ID</dt><dd>{record.riderId}</dd></div>
                          <div><dt>Vehicle</dt><dd>{record.vehicleType}</dd></div>
                        </>
                      )}
                      <div><dt>Email</dt><dd>{record.email}</dd></div>
                      <div><dt>Phone</dt><dd>{record.phone}</dd></div>
                    </dl>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  )
}
