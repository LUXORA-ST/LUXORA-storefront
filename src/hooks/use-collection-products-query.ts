import { useInfiniteQuery } from '@tanstack/react-query'
import { collectionProductsQueryOptions } from '#/hooks/queries/products-queries'
import type { ProductPage } from '#/types/product'

interface UseCollectionProductsQueryParams {
  collectionId: string
  initialPage: ProductPage
}

export function useCollectionProductsQuery({
  collectionId,
  initialPage,
}: UseCollectionProductsQueryParams) {
  return useInfiniteQuery({
    ...collectionProductsQueryOptions(collectionId),
    initialData: {
      pages: [initialPage],
      pageParams: [null],
    },
  })
}
