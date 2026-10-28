import express from 'express'
import {
  loginCustomer,
  loginRider,
  loginStaff,
  loginWorker,
  registerCustomer,
} from '../controller/authController.js'

const router = express.Router()

router.post('/customer/register', registerCustomer)
router.post('/customer/login', loginCustomer)
router.post('/worker/login', loginWorker)
router.post('/rider/login', loginRider)
router.post('/staff/login', loginStaff)

export default router
