import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { collectionsFeedQueryOptions } from '#/hooks/queries/collections-queries'

export function useCollectionsFeedQuery() {
  return useSuspenseInfiniteQuery(collectionsFeedQueryOptions(3))
}
