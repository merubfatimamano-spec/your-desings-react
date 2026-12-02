
import axios from 'axios'

const apiBaseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

const api = axios.create()

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export function getApiErrorMessage(error, fallback) {
  if (error?.response?.data?.message) {
    return error.response.data.message
  }

  if (error?.request) {
    return 'Cannot reach the server. Check that the backend is running and VITE_API_URL is correct.'
  }

  return error?.message || fallback
}

export async function addProductAxiosFunction(data) {
  return api.post(`${apiBaseUrl}/add_product`, data)
}

export async function fetchProducts(workerId, signal, category) {
  const params = {
    ...(workerId ? { workerId } : {}),
    ...(category ? { category } : {}),
  }

  return api.get(`${apiBaseUrl}/products`, {
    params: Object.keys(params).length ? params : undefined,
    signal,
  })
}

export async function fetchWorkers() {
  return api.get(`${apiBaseUrl}/workers`)
}

export async function fetchRiders() {
  return api.get(`${apiBaseUrl}/riders`)
}

export async function registerWorker(data) {
  return api.post(`${apiBaseUrl}/workers`, data)
}

export async function registerRider(data) {
  return api.post(`${apiBaseUrl}/riders`, data)
}

export async function registerCustomer(data) {
  return api.post(`${apiBaseUrl}/auth/customer/register`, data)
}

export async function loginCustomer(data) {
  return api.post(`${apiBaseUrl}/auth/customer/login`, data)
}

export async function loginWorker(data) {
  return api.post(`${apiBaseUrl}/auth/worker/login`, data)
}

export async function loginRider(data) {
  return api.post(`${apiBaseUrl}/auth/rider/login`, data)
}

export async function loginStaff(data) {
  return api.post(`${apiBaseUrl}/auth/staff/login`, data)
}

export async function updateProduct(data) {
  const { productId, workerId, ...productData } = data
  const formData = new FormData()

  Object.entries(productData).forEach(([key, value]) => {
    if (key === 'productImages') {
      Array.from(value || []).forEach((image) => formData.append('productImages', image))
    } else {
      formData.append(key, value)
    }
  })

  return api.put(`${apiBaseUrl}/products/${encodeURIComponent(productId)}`, formData)
}

export async function deleteProduct(data) {
  const { productId, category } = data

  return api.delete(`${apiBaseUrl}/products/${encodeURIComponent(productId)}`, {
    data: { category },
  })
}
