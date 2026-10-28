import express from 'express'
import { productController } from '../controller/productController.js'
import upload from '../middleware/upload.js'

const router = express.Router()

router.post('/', upload.array('productImages'), productController)

export default router