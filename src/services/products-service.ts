import {
  productListSchema,
  productPageSchema,
  productSchema,
} from '#/schemas/product-schema'
import { apiRequest } from '#/services/http-client'
import type { Product, ProductPage } from '#/types/product'

interface FetchProductsParams {
  collectionId?: string
  query?: string
  cursor?: string | null
  limit?: number
}

export function fetchProducts(
  { collectionId, query, cursor, limit = 12 }: FetchProductsParams = {},
  signal?: AbortSignal,
): Promise<ProductPage> {
  const params = new URLSearchParams({ limit: String(limit) })
  if (cursor) params.set('cursor', cursor)
  if (collectionId) params.set('collectionId', collectionId)
  if (query) params.set('q', query)

  return apiRequest(`/products?${params.toString()}`, productPageSchema, {
    signal,
  })
}

export function fetchProduct(
  productId: string,
  signal?: AbortSignal,
): Promise<Product> {
  return apiRequest(
    `/products/${encodeURIComponent(productId)}`,
    productSchema,
    { signal },
  )
}

export function fetchProductsByIds(
  productIds: string[],
  signal?: AbortSignal,
): Promise<Product[]> {
  const ids = productIds.join(',')
  return apiRequest(
    `/products/batch?ids=${encodeURIComponent(ids)}`,
    productListSchema,
    { signal },
  )
}
