
import express from 'express'
import { productController } from '../controller/productController.js'
import upload from '../middleware/upload.js'
import auth from '../middleware/auth.js'
import authorizeRole from '../middleware/authorizeRole.js'

const router = express.Router()

router.post(
  '/',
  auth,
  authorizeRole('worker'),
  upload.array('productImages'),
  productController
)

export default router
