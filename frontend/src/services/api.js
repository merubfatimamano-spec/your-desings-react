import axios from 'axios'

export async function addProductAxiosFunction(data) {
  return axios.post('http://localhost:3000/add_product', data)
}
