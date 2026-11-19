import { useSuspenseQuery } from '@tanstack/react-query'
import { productQueryOptions } from '#/hooks/queries/products-queries'

export function useProductQuery(productId: string) {
  return useSuspenseQuery(productQueryOptions(productId))
}
