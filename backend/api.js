
import cors from 'cors'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import productRoutes from './routes/productRoutes.js'
import directoryRoutes from './routes/directoryRoutes.js'
import authRoutes from './routes/authRoutes.js'
import upload from './middleware/upload.js'
import auth from './middleware/auth.js'
import authorizeRole from './middleware/authorizeRole.js'

import {
  deleteProduct,
  getProducts,
  updateProduct,
} from './controller/productController.js'

import connectDB from './connection.js'

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const configuredOrigins = (process.env.FRONTEND_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(cors({
  origin(origin, callback) {
    const isLocalDevelopmentOrigin =
      /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin || '')

    if (
      !origin ||
      configuredOrigins.includes(origin) ||
      isLocalDevelopmentOrigin
    ) {
      return callback(null, true)
    }

    return callback(new Error(`Origin is not allowed by CORS: ${origin}`))
  },
}))

app.use(express.json())

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use('/add_product', productRoutes)

app.get('/products', getProducts)

app.put(
  '/products/:productId',
  auth,
  authorizeRole('worker'),
  upload.array('productImages'),
  updateProduct
)

app.delete(
  '/products/:productId',
  auth,
  authorizeRole('worker'),
  deleteProduct
)

app.use('/', directoryRoutes)

app.use('/auth', authRoutes)

app.use((error, req, res, next) => {
  console.error(error)

  if (res.headersSent) {
    return next(error)
  }

  const status =
    error.name === 'MulterError' ||
    error.message?.startsWith('Only image')
      ? 400
      : 500

  res.status(status).json({
    message: status === 400
      ? error.message || 'Invalid request.'
      : 'An unexpected server error occurred.',
  })
})

const port = Number(process.env.PORT) || 3000

const startServer = async () => {
  try {
    await connectDB()

    app.listen(port, () => {
      console.log(`Server is running on port ${port}.`)
    })
  } catch (error) {
    console.error('Backend could not start because database connection failed.')
    process.exit(1)
  }
}

startServer()
