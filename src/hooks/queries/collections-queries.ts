import { infiniteQueryOptions } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import { fetchCollectionsFeed } from '#/services/collections-service'

export function collectionsFeedQueryOptions(limit = 3) {
  return infiniteQueryOptions({
    queryKey: queryKeys.collections.feed(limit),
    queryFn: ({ pageParam, signal }) =>
      fetchCollectionsFeed({ cursor: pageParam, limit }, signal),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 60_000,
  })
}
