import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useContext } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Footer from './components/Footer.jsx'
import AdminLogin from './forms/AdminLogin.jsx'
import UserLogin from './forms/UserLogin.jsx'
import StoreManagerLogin from './forms/StoreManagerLogin.jsx'
import OrderManagerLogin from './forms/OrderManagerLogin.jsx'
import InventoryManagerLogin from './forms/InventoryManagerLogin.jsx'
import StaffManagerLogin from './forms/StaffManagerLogin.jsx'
import SupportLogin from './forms/SupportLogin.jsx'
import WorkerLogin from './forms/WorkerLogin.jsx'
import WorkerDashboard from './forms/WorkerDashboard.jsx'
import ProductManagementDashboard from './forms/ProductManagementDashboard.jsx'
import AddProduct from './forms/AddProduct.jsx'
import DeleteProduct from './forms/DeleteProduct.jsx'
import UpdateProduct from './forms/UpdateProduct.jsx'
import WorkerProductList from './forms/WorkerProductList.jsx'
import RiderLogin from './forms/RiderLogin.jsx'
import AdminSite from './forms/AdminSite.jsx'
import AdminView from './forms/AdminView.jsx'
import productCategories, { getProductCategorySlug } from './constants/productCategories.js'
import CategoryPage from './pages/CategoryPage.jsx'
import RoleDashboard from './forms/RoleDashboard.jsx'
import { UserContext } from './contexts/UserContext.jsx'

const loginPaths = {
  admin: '/login/admin',
  'store-manager': '/login/store-manager',
  'order-manager': '/login/order-manager',
  'inventory-manager': '/login/inventory-manager',
  'staff-manager': '/login/staff-manager',
  support: '/login/support',
  worker: '/login/worker',
  rider: '/login/rider',
}

const dashboardPaths = {
  ...Object.fromEntries(
    Object.keys(loginPaths)
      .filter((role) => role !== 'worker')
      .map((role) => [role, `/${role}/dashboard`]),
  ),
  worker: '/worker/dashboard',
}

const categoryImages = {
  'Women Wear': 'https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?auto=format&fit=crop&w=900&q=80',
  'Hand Embroidery': 'https://plus.unsplash.com/premium_photo-1677355760435-8c1f1d81edc5?auto=format&fit=crop&w=900&q=80',
  'Men’s Wear': 'https://plus.unsplash.com/premium_photo-1691030255948-0276ee6f711e?auto=format&fit=crop&w=900&q=80',
  'Western Wear': 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=900&q=80',
  'Bridal and Groom': 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=80',
}

function LandingPage() {
  const { user } = useContext(UserContext)

  return (
    <>
      <Navbar />
      {user?.role === 'customer' && (
        <p className="welcome-message" role="status">Welcome, {user.name}!</p>
      )}
      <main>
        <Hero />
        <section id="collections" className="section">
          <div className="container">
            <p className="eyebrow">Made for you</p>
            <h2 className="section-title">Your style, your choice</h2>
            <p className="section-copy">
              Choose your outfit, share the details, and let our skilled team bring your
              design to life.
            </p>
            <div className="category-list">
              {productCategories.map((category) => {
                return (
                  <article
                    className="category-card"
                    key={category}
                    style={{ backgroundImage: `linear-gradient(0deg, #000c, #0002), url('${categoryImages[category]}')` }}
                  >
                    <h3>{category}</h3>
                    <Link
                      className="category-view-button"
                      to={`/collections/${getProductCategorySlug(category)}`}
                    >
                      View Products
                    </Link>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
        <HowItWorks />
      </main>
      <Footer />
    </>
  )
}

function LoginSuccessPage() {
  const { state } = useLocation()
  const { user } = useContext(UserContext)

  if (!user) {
    return <Navigate to={loginPaths[state?.role] || '/'} replace />
  }

  return <Navigate to={dashboardPaths[user.role] || '/'} replace />
}

function ProtectedRoute({ role, children }) {
  const { user } = useContext(UserContext)

  if (!user || !localStorage.getItem('token')) {
    return <Navigate to={loginPaths[role] || '/'} replace />
  }

  if (user.role !== role) {
    return <Navigate to={dashboardPaths[user.role] || '/'} replace />
  }

  return children
}

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(UserContext)

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      aria-pressed={theme === 'dark'}
    >
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  )
}

export default function App() {
  return (
    <>
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/collections/:categorySlug" element={<CategoryPage />} />
        <Route path="/customer" element={<UserLogin />} />
        <Route path="/admin" element={<AdminSite />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><RoleDashboard role="admin" /></ProtectedRoute>} />
        <Route path="/admin/view" element={<Navigate to="/admin/view/products" replace />} />
        <Route path="/admin/view/:section" element={<ProtectedRoute role="admin"><AdminView /></ProtectedRoute>} />
        <Route path="/admin/add-product" element={<Navigate to="/worker/product-management" replace />} />
        <Route path="/login/admin" element={<AdminLogin />} />
        <Route path="/login/user" element={<UserLogin />} />
        <Route path="/login/store-manager" element={<StoreManagerLogin />} />
        <Route path="/login/order-manager" element={<OrderManagerLogin />} />
        <Route path="/login/inventory-manager" element={<InventoryManagerLogin />} />
        <Route path="/login/staff-manager" element={<StaffManagerLogin />} />
        <Route path="/login/support" element={<SupportLogin />} />
        <Route path="/login/worker" element={<WorkerLogin />} />
        <Route path="/worker/dashboard" element={<ProtectedRoute role="worker"><WorkerDashboard /></ProtectedRoute>} />
        <Route path="/worker/product-management" element={<ProtectedRoute role="worker"><ProductManagementDashboard /></ProtectedRoute>} />
        <Route path="/worker/add-product" element={<ProtectedRoute role="worker"><AddProduct /></ProtectedRoute>} />
        <Route path="/worker/delete-product" element={<ProtectedRoute role="worker"><DeleteProduct /></ProtectedRoute>} />
        <Route path="/worker/update-product" element={<ProtectedRoute role="worker"><UpdateProduct /></ProtectedRoute>} />
        <Route path="/worker/products" element={<ProtectedRoute role="worker"><WorkerProductList /></ProtectedRoute>} />
        <Route path="/login/rider" element={<RiderLogin />} />
        <Route path="/rider/dashboard" element={<ProtectedRoute role="rider"><RoleDashboard role="rider" /></ProtectedRoute>} />
        <Route path="/store-manager/dashboard" element={<ProtectedRoute role="store-manager"><RoleDashboard role="store-manager" /></ProtectedRoute>} />
        <Route path="/order-manager/dashboard" element={<ProtectedRoute role="order-manager"><RoleDashboard role="order-manager" /></ProtectedRoute>} />
        <Route path="/inventory-manager/dashboard" element={<ProtectedRoute role="inventory-manager"><RoleDashboard role="inventory-manager" /></ProtectedRoute>} />
        <Route path="/staff-manager/dashboard" element={<ProtectedRoute role="staff-manager"><RoleDashboard role="staff-manager" /></ProtectedRoute>} />
        <Route path="/support/dashboard" element={<ProtectedRoute role="support"><RoleDashboard role="support" /></ProtectedRoute>} />
        <Route path="/login/success" element={<LoginSuccessPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </>
  )
}