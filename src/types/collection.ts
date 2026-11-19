import type { z } from 'zod'
import type {
  collectionFeedItemSchema,
  collectionFeedPageSchema,
  collectionSchema,
} from '#/schemas/collection-schema'

export type Collection = z.infer<typeof collectionSchema>
export type CollectionFeedItem = z.infer<typeof collectionFeedItemSchema>
export type CollectionFeedPage = z.infer<typeof collectionFeedPageSchema>
