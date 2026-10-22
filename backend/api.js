import cors from 'cors'
import express from 'express'
import productRoutes from './routes/productRoutes.js'

const app = express()

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())
app.use('/add_product', productRoutes)

app.use((error, req, res, next) => {
  console.error(error)
  if (res.headersSent) {
    next(error)
    return
  }

  const status = error.name === 'MulterError' || error.message.startsWith('Only image')
    ? 400
    : 500
  res.status(status).json({ message: error.message || 'An unexpected server error occurred.' })
})

const port = Number(process.env.PORT) || 3000

app.listen(port, () => console.log(`Server is running on port ${port}.`))
