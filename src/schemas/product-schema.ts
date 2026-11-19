import { z } from 'zod'

export const productImageSchema = z.object({
  id: z.string().min(1),
  url: z.string().min(1),
  alt: z.string().min(1),
})

export const productSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string(),
  salePrice: z.number().int().nonnegative(),
  originalPrice: z.number().int().nonnegative(),
  images: z.array(productImageSchema).min(1).max(3),
  isAvailable: z.boolean(),
  collectionId: z.string().min(1),
})

export const productPageSchema = z.object({
  items: z.array(productSchema),
  nextCursor: z.string().nullable(),
})

export const productListSchema = z.array(productSchema)
