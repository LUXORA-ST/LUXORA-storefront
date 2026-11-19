import type { z } from 'zod'
import type {
  productImageSchema,
  productPageSchema,
  productSchema,
} from '#/schemas/product-schema'

export type ProductImage = z.infer<typeof productImageSchema>
export type Product = z.infer<typeof productSchema>
export type ProductPage = z.infer<typeof productPageSchema>
