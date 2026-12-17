import type { ZodType } from 'zod'
import { ApiError } from '#/services/api-error'
import {
  getCollectionProducts,
  getCollectionsFeed,
  getMockSettings,
  getProductById,
  getProductsByIds,
  getProductsFeed,
  searchProducts,
} from '#/services/mock/mock-db'
import { mockDelay } from '#/services/mock/mock-delay'

interface MockRequestOptions {
  signal?: AbortSignal
}

function parsePositiveInteger(
  value: string | null,
  fallback: number,
  maximum: number,
): number {
  const parsed = Number.parseInt(value ?? '', 10)
  if (!Number.isFinite(parsed) || parsed < 1) return fallback
  return Math.min(parsed, maximum)
}

export async function handleMockRequest<T>(
  path: string,
  schema: ZodType<T>,
  options: MockRequestOptions = {},
): Promise<T> {
  await mockDelay(160)

  if (options.signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError')
  }

  const url = new URL(path, 'https://mock.luxora.local')
  const cursor = url.searchParams.get('cursor')
  const limit = parsePositiveInteger(url.searchParams.get('limit'), 12, 24)

  if (url.pathname === '/settings') {
    return schema.parse(getMockSettings())
  }

  if (url.pathname === '/collections/feed') {
    const feedLimit = parsePositiveInteger(url.searchParams.get('limit'), 3, 10)
    return schema.parse(getCollectionsFeed(cursor, feedLimit, 8))
  }

  if (url.pathname === '/products/batch') {
    const ids = (url.searchParams.get('ids') ?? '')
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean)
    return schema.parse(getProductsByIds(ids))
  }

  if (url.pathname === '/products') {
    const query = url.searchParams.get('q')?.trim() ?? ''
    const collectionId = url.searchParams.get('collectionId')?.trim() ?? ''

    if (query) {
      return schema.parse(
        searchProducts(query, cursor, limit, collectionId || undefined),
      )
    }

    if (collectionId) {
      return schema.parse(getCollectionProducts(collectionId, cursor, limit))
    }

    return schema.parse(getProductsFeed(cursor, limit))
  }

  if (url.pathname.startsWith('/products/')) {
    const productId = decodeURIComponent(
      url.pathname.slice('/products/'.length),
    )
    const product = getProductById(productId)
    if (!product) {
      throw new ApiError('Product not found', 404, 'product_not_found')
    }
    return schema.parse(product)
  }

  throw new ApiError('Not found', 404, 'not_found')
}
