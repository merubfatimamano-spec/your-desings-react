import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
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

function LandingPage() {
  return (
    <>
      <Navbar />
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
              <article
                className="category-card"
                style={{ backgroundImage: "linear-gradient(0deg, #000c, #0002), url('https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?auto=format&fit=crop&w=900&q=80')" }}
              >
                <h3>Women Wear</h3>
                <p>Traditional styles made to fit your choice.</p>
              </article>
              <article
                className="category-card"
                style={{ backgroundImage: "linear-gradient(0deg, #000c, #0002), url('https://plus.unsplash.com/premium_photo-1677355760435-8c1f1d81edc5?auto=format&fit=crop&w=900&q=80')" }}
              >
                <h3>Hand Embroidery</h3>
                <p>Beautiful hand-embroidered details for your outfit.</p>
              </article>
              <article
                className="category-card"
                style={{ backgroundImage: "linear-gradient(0deg, #000c, #0002), url('https://plus.unsplash.com/premium_photo-1691030255948-0276ee6f711e?auto=format&fit=crop&w=900&q=80')" }}
              >
                <h3>Men’s Wear</h3>
                <p>Traditional Pakistani styles for men and boys.</p>
              </article>
              <article
                className="category-card"
                style={{ backgroundImage: "linear-gradient(0deg, #000c, #0002), url('https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=900&q=80')" }}
              >
                <h3>Western wear</h3>
                <p>Everyday and occasion wear designed by you.</p>
              </article>
              <article
                className="category-card"
                style={{ backgroundImage: "linear-gradient(0deg, #000c, #0002), url('https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=80')" }}
              >
                <h3>Bridal and groom</h3>
                <p>Special designs for your most important days.</p>
              </article>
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
  return state?.authenticated ? null : <Navigate to="/" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/customer" element={<UserLogin />} />
      <Route path="/admin" element={<AdminSite />} />
      <Route path="/admin/view" element={<Navigate to="/admin/view/products" replace />} />
      <Route path="/admin/view/:section" element={<AdminView />} />
      <Route path="/admin/add-product" element={<Navigate to="/worker/product-management" replace />} />
      <Route path="/login/admin" element={<AdminLogin />} />
      <Route path="/login/user" element={<UserLogin />} />
      <Route path="/login/store-manager" element={<StoreManagerLogin />} />
      <Route path="/login/order-manager" element={<OrderManagerLogin />} />
      <Route path="/login/inventory-manager" element={<InventoryManagerLogin />} />
      <Route path="/login/staff-manager" element={<StaffManagerLogin />} />
      <Route path="/login/support" element={<SupportLogin />} />
      <Route path="/login/worker" element={<WorkerLogin />} />
      <Route path="/worker/dashboard" element={<WorkerDashboard />} />
      <Route path="/worker/product-management" element={<ProductManagementDashboard />} />
      <Route path="/worker/add-product" element={<AddProduct />} />
      <Route path="/worker/delete-product" element={<DeleteProduct />} />
      <Route path="/worker/update-product" element={<UpdateProduct />} />
      <Route path="/worker/products" element={<WorkerProductList />} />
      <Route path="/login/rider" element={<RiderLogin />} />
      <Route path="/login/success" element={<LoginSuccessPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  )
}