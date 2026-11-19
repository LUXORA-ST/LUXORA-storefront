import { useInfiniteQuery } from '@tanstack/react-query'
import { productSearchQueryOptions } from '#/hooks/queries/products-queries'

export function useProductSearchQuery(query: string) {
  return useInfiniteQuery(productSearchQueryOptions(query))
}
