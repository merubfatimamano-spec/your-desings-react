import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'

const productSchema = z.object({
  productId: z
    .string()
    .min(1, 'Product ID is required')
    .max(6, 'Product ID must be at most 6 characters'),
  productName: z
    .string()
    .min(2, 'Product name must be at least 2 characters')
    .max(10, 'Product name must be at most 10 characters'),
  productDescription: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(20, 'Description must be at most 20 characters'),
  productImages: z
    .any()
    .refine((files) => files?.length > 0, 'At least one image is required'),
})

export default function AddProduct() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
  })

  function submitProduct(data) {
    console.log('Product submitted.', data)
  }

  return (
    <main className="add-product-page">
      <header className="login-header">
        <Link className="brand" to="/">Your Designs</Link>
        <Link className="back-link" to="/admin">Back to admin</Link>
      </header>

      <section className="product-form-card">
        <p className="eyebrow">Inventory</p>
        <h1>Add product</h1>
        <p className="product-form-copy">Enter the product details below.</p>

        <form onSubmit={handleSubmit(submitProduct)} noValidate>
          <div className="product-field">
            <label htmlFor="productId">Product ID</label>
            <input
              id="productId"
              type="text"
              placeholder="Enter product ID"
              aria-invalid={Boolean(errors.productId)}
              aria-describedby={errors.productId ? 'productId-error' : undefined}
              {...register('productId')}
            />
            {errors.productId && (
              <span className="form-error" id="productId-error" role="alert">
                {errors.productId.message}
              </span>
            )}
          </div>

          <div className="product-field">
            <label htmlFor="productName">Product name</label>
            <input
              id="productName"
              type="text"
              placeholder="Enter product name"
              aria-invalid={Boolean(errors.productName)}
              aria-describedby={errors.productName ? 'productName-error' : undefined}
              {...register('productName')}
            />
            {errors.productName && (
              <span className="form-error" id="productName-error" role="alert">
                {errors.productName.message}
              </span>
            )}
          </div>

          <div className="product-field">
            <label htmlFor="productDescription">Product description</label>
            <textarea
              id="productDescription"
              rows={4}
              placeholder="Enter product description"
              aria-invalid={Boolean(errors.productDescription)}
              aria-describedby={
                errors.productDescription ? 'productDescription-error' : undefined
              }
              {...register('productDescription')}
            />
            {errors.productDescription && (
              <span
                className="form-error"
                id="productDescription-error"
                role="alert"
              >
                {errors.productDescription.message}
              </span>
            )}
          </div>

          <div className="product-field">
            <label htmlFor="productImages">Product images</label>
            <input
              id="productImages"
              type="file"
              accept="image/*"
              multiple
              aria-invalid={Boolean(errors.productImages)}
              aria-describedby={errors.productImages ? 'productImages-error' : undefined}
              {...register('productImages')}
            />
            {errors.productImages && (
              <span className="form-error" id="productImages-error" role="alert">
                {errors.productImages.message}
              </span>
            )}
          </div>

          <button className="product-submit" type="submit">Add product</button>
        </form>
      </section>
    </main>
  )
}
