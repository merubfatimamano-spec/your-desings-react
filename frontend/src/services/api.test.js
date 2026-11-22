// Runtime validation coverage for frontend API requests.
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('axios', () => ({
  default: {
    delete: vi.fn(),
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
  },
}))

import axios from 'axios'
import {
  addProductAxiosFunction,
  deleteProduct,
  fetchProducts,
  fetchRiders,
  fetchWorkers,
  getApiErrorMessage,
  loginCustomer,
  loginRider,
  loginStaff,
  loginWorker,
  registerCustomer,
  registerRider,
  registerWorker,
  updateProduct,
} from './api.js'
import productCategories, {
  getProductCategoryFromSlug,
  getProductCategorySlug,
} from '../constants/productCategories.js'

const apiBaseUrl = 'http://localhost:3000'

describe('frontend API requests', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    axios.delete.mockResolvedValue({ data: { message: 'ok' } })
    axios.get.mockResolvedValue({ data: { message: 'ok' } })
    axios.post.mockResolvedValue({ data: { message: 'ok' } })
    axios.put.mockResolvedValue({ data: { message: 'ok' } })
  })

  it('explains unreachable API requests and preserves backend validation messages', () => {
    expect(getApiErrorMessage({ request: {} }, 'Fallback message')).toMatch(/backend is running/)
    expect(getApiErrorMessage({ response: { data: { message: 'Invalid details.' } } }, 'Fallback message'))
      .toBe('Invalid details.')
    expect(getApiErrorMessage(new Error('Unexpected error.'), 'Fallback message')).toBe('Unexpected error.')
  })

  it('uses the existing customer, worker, rider, and staff authentication routes', async () => {
    const details = { email: 'person@example.com', password: 'secure-password' }
    await registerCustomer(details)
    await loginCustomer(details)
    await registerWorker(details)
    await loginWorker(details)
    await registerRider(details)
    await loginRider(details)
    await loginStaff(details)

    expect(axios.post.mock.calls.map(([url]) => url)).toEqual([
      `${apiBaseUrl}/auth/customer/register`,
      `${apiBaseUrl}/auth/customer/login`,
      `${apiBaseUrl}/workers`,
      `${apiBaseUrl}/auth/worker/login`,
      `${apiBaseUrl}/riders`,
      `${apiBaseUrl}/auth/rider/login`,
      `${apiBaseUrl}/auth/staff/login`,
    ])
    expect(axios.post.mock.calls.map(([, body]) => body)).toEqual(
      Array(7).fill(details),
    )
  })

  it('loads products, workers, and riders from their read endpoints', async () => {
    const signal = new AbortController().signal
    await fetchProducts('WORKER-01', signal)
    await fetchProducts(undefined, signal, 'Western Wear')
    await fetchWorkers()
    await fetchRiders()

    expect(axios.get.mock.calls).toEqual([
      [`${apiBaseUrl}/products`, { params: { workerId: 'WORKER-01' }, signal }],
      [`${apiBaseUrl}/products`, { params: { category: 'Western Wear' }, signal }],
      [`${apiBaseUrl}/workers`],
      [`${apiBaseUrl}/riders`],
    ])
  })

  it('maps every product category to a unique collection route', () => {
    const slugs = productCategories.map(getProductCategorySlug)

    expect(new Set(slugs).size).toBe(productCategories.length)
    expect(slugs.map(getProductCategoryFromSlug)).toEqual(productCategories)
    expect(getProductCategoryFromSlug('unknown-category')).toBeUndefined()
  })

  it('sends product create, update, and delete requests to the matching routes', async () => {
    const createData = new FormData()
    createData.append('workerId', 'WORKER-01')
    await addProductAxiosFunction(createData)
    await updateProduct({
      workerId: 'WORKER-01',
      productId: 'PRODUCT-01',
      category: 'Western Wear',
      price: '10',
      availableQuantity: '1',
      productName: 'Sample item',
      productDescription: 'A sample product description.',
    })
    await deleteProduct({
      workerId: 'WORKER-01',
      password: 'secure-password',
      productId: 'PRODUCT-01',
      category: 'Western Wear',
    })

    expect(axios.post).toHaveBeenCalledWith(`${apiBaseUrl}/add_product`, createData)
    expect(axios.put).toHaveBeenCalledWith(
      `${apiBaseUrl}/products/PRODUCT-01`,
      expect.any(FormData),
    )
    expect(axios.delete).toHaveBeenCalledWith(
      `${apiBaseUrl}/products/PRODUCT-01`,
      { data: { workerId: 'WORKER-01', password: 'secure-password', category: 'Western Wear' } },
    )
  })
})
