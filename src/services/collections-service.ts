import { collectionFeedPageSchema } from '#/schemas/collection-schema'
import { apiRequest } from '#/services/http-client'
import type { CollectionFeedPage } from '#/types/collection'

interface FetchCollectionsFeedParams {
  cursor?: string | null
  limit?: number
}

export function fetchCollectionsFeed(
  { cursor, limit = 3 }: FetchCollectionsFeedParams = {},
  signal?: AbortSignal,
): Promise<CollectionFeedPage> {
  const params = new URLSearchParams({ limit: String(limit) })
  if (cursor) params.set('cursor', cursor)

  return apiRequest(`/collections/feed?${params.toString()}`, collectionFeedPageSchema, {
    signal,
  })
}
