import axios from 'axios'

export async function addProductAxiosFunction(data) {
  return axios.post('http://localhost:3000/add_product', data)
}

export async function fetchProducts(workerId, signal) {
  return axios.get('http://localhost:3000/products', {
    params: workerId ? { workerId } : undefined,
    signal,
  })
}

export async function fetchWorkers() {
  return axios.get('http://localhost:3000/workers')
}

export async function fetchRiders() {
  return axios.get('http://localhost:3000/riders')
}

export async function registerWorker(data) {
  return axios.post('http://localhost:3000/workers', data)
}

export async function registerRider(data) {
  return axios.post('http://localhost:3000/riders', data)
}

export async function registerCustomer(data) {
  return axios.post('http://localhost:3000/auth/customer/register', data)
}

export async function loginCustomer(data) {
  return axios.post('http://localhost:3000/auth/customer/login', data)
}

export async function loginWorker(data) {
  return axios.post('http://localhost:3000/auth/worker/login', data)
}

export async function loginRider(data) {
  return axios.post('http://localhost:3000/auth/rider/login', data)
}

export async function loginStaff(data) {
  return axios.post('http://localhost:3000/auth/staff/login', data)
}

export async function updateProduct(data) {
  const { productId, ...productData } = data
  const formData = new FormData()
  Object.entries(productData).forEach(([key, value]) => {
    if (key === 'productImages') {
      Array.from(value || []).forEach((image) => formData.append('productImages', image))
    } else {
      formData.append(key, value)
    }
  })
  return axios.put(`http://localhost:3000/products/${encodeURIComponent(productId)}`, formData)
}

export async function deleteProduct(data) {
  const { productId, ...productData } = data
  return axios.delete(`http://localhost:3000/products/${encodeURIComponent(productId)}`, { data: productData })
}
