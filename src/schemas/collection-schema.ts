import { z } from 'zod'
import { productPageSchema } from '#/schemas/product-schema'

export const collectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  backgroundColor: z.string().min(1),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2000),
})

export const collectionFeedItemSchema = z.object({
  collection: collectionSchema,
  products: productPageSchema,
})

export const collectionFeedPageSchema = z.object({
  items: z.array(collectionFeedItemSchema),
  nextCursor: z.string().nullable(),
})
