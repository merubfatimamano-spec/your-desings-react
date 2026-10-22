import express from 'express'
import multer from 'multer'
import { productController } from '../controller/productController.js'

const router = express.Router()

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.startsWith('image/')) {
      callback(new Error('Only image files can be uploaded.'))
      return
    }
    callback(null, true)
  },
})

router.post('/', upload.array('productImages', 5), productController)

export default router
