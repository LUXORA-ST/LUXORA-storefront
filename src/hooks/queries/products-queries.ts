import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import {
  fetchProduct,
  fetchProducts,
  fetchProductsByIds,
} from '#/services/products-service'

export function collectionProductsQueryOptions(
  collectionId: string,
  limit = 8,
) {
  return infiniteQueryOptions({
    queryKey: queryKeys.products.collection(collectionId, limit),
    queryFn: ({ pageParam, signal }) =>
      fetchProducts({ collectionId, cursor: pageParam, limit }, signal),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 60_000,
  })
}

export function productSearchQueryOptions(query: string, limit = 12) {
  return infiniteQueryOptions({
    queryKey: queryKeys.products.search(query),
    queryFn: ({ pageParam, signal }) =>
      fetchProducts({ query, cursor: pageParam, limit }, signal),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 30_000,
    enabled: query.trim().length > 0,
  })
}

export function productQueryOptions(productId: string) {
  return queryOptions({
    queryKey: queryKeys.products.detail(productId),
    queryFn: ({ signal }) => fetchProduct(productId, signal),
    staleTime: 60_000,
  })
}

export function productsByIdsQueryOptions(productIds: string[]) {
  const ids = [...new Set(productIds)].sort()
  return queryOptions({
    queryKey: queryKeys.products.batch(ids),
    queryFn: ({ signal }) => fetchProductsByIds(ids, signal),
    enabled: ids.length > 0,
    staleTime: 15_000,
  })
}
