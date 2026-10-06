import AdminLogin from './AdminLogin.jsx'
import InventoryManagerLogin from './InventoryManagerLogin.jsx'
import OrderManagerLogin from './OrderManagerLogin.jsx'
import OwnerLogin from './OwnerLogin.jsx'
import ProductCheckerLogin from './ProductCheckerLogin.jsx'
import RiderLogin from './RiderLogin.jsx'
import StaffManagerLogin from './StaffManagerLogin.jsx'
import StoreManagerLogin from './StoreManagerLogin.jsx'
import SupportLogin from './SupportLogin.jsx'
import UserLogin from './UserLogin.jsx'
import WorkerLogin from './WorkerLogin.jsx'

export default function FormsSequence() {
  return (
    <main className="container py-5">
      <header className="text-center mb-5">
        <h1 className="fw-bold" style={{ color: '#0f3d33' }}>Your Designs</h1>
        <p className="text-secondary mb-0">Sign-in forms for each workspace role</p>
      </header>
      <div className="row g-4">
        <div className="col-12 col-md-6 col-xl-4"><AdminLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><OwnerLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><UserLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><StoreManagerLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><OrderManagerLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><InventoryManagerLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><StaffManagerLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><ProductCheckerLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><SupportLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><WorkerLogin /></div>
        <div className="col-12 col-md-6 col-xl-4"><RiderLogin /></div>

        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="fw-bold" style={{ color: '#0f3d33' }}>Admin dashboard</h2>
              <p className="text-secondary">Product management preview</p>
              <div className="row g-4">
                <div className="col-12 col-md-6">
                  <h3 className="h5">Add product</h3>
                  <input className="form-control mb-3" placeholder="Product name" />
                  <input className="form-control mb-3" placeholder="Price" />
                  <button className="btn" type="button" style={{ backgroundColor: '#0f3d33', color: '#c9a24b' }}>Add product</button>
                </div>
                <div className="col-12 col-md-6">
                  <h3 className="h5">Remove product</h3>
                  <input className="form-control mb-3" placeholder="Product name" />
                  <button className="btn" type="button" style={{ backgroundColor: '#c9a24b', color: '#1b1b22' }}>Remove product</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
