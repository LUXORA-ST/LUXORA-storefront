import { mockCollections } from '#/services/mock/mock-collections'
import { mockProducts } from '#/services/mock/mock-products'
import { mockSettings } from '#/services/mock/mock-settings'
import type { CollectionFeedPage } from '#/types/collection'
import type { Page } from '#/types/pagination'
import type { Product } from '#/types/product'

function decodeCursor(cursor: string | null): number {
  const parsed = Number.parseInt(cursor ?? '0', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
}

export function paginate<T>(
  items: T[],
  cursor: string | null,
  limit: number,
): Page<T> {
  const start = decodeCursor(cursor)
  const pageItems = items.slice(start, start + limit)
  const nextOffset = start + pageItems.length

  return {
    items: pageItems,
    nextCursor: nextOffset < items.length ? String(nextOffset) : null,
  }
}

export function getCollectionProducts(
  collectionId: string,
  cursor: string | null,
  limit: number,
): Page<Product> {
  return paginate(
    mockProducts.filter((product) => product.collectionId === collectionId),
    cursor,
    limit,
  )
}

export function searchProducts(
  query: string,
  cursor: string | null,
  limit: number,
  collectionId?: string,
): Page<Product> {
  const normalized = query.trim().toLowerCase()
  const collectionsById = new Map(
    mockCollections.map((collection) => [collection.id, collection]),
  )
  const results = normalized
    ? mockProducts.filter((product) => {
        if (collectionId && product.collectionId !== collectionId) return false
        const collectionTitle =
          collectionsById.get(product.collectionId)?.title.toLowerCase() ?? ''
        return (
          product.name.toLowerCase().includes(normalized) ||
          collectionTitle.includes(normalized)
        )
      })
    : mockProducts

  return paginate(results, cursor, limit)
}

export function getProductsFeed(
  cursor: string | null,
  limit: number,
): Page<Product> {
  return paginate(mockProducts, cursor, limit)
}

export function getProductById(productId: string): Product | null {
  return mockProducts.find((product) => product.id === productId) ?? null
}

export function getProductsByIds(ids: string[]): Product[] {
  const requested = new Set(ids)
  return mockProducts.filter((product) => requested.has(product.id))
}

export function getCollectionsFeed(
  cursor: string | null,
  limit: number,
  previewLimit: number,
): CollectionFeedPage {
  const collectionsPage = paginate(mockCollections, cursor, limit)

  return {
    items: collectionsPage.items.map((collection) => ({
      collection,
      products: getCollectionProducts(collection.id, null, previewLimit),
    })),
    nextCursor: collectionsPage.nextCursor,
  }
}

export function getMockSettings() {
  return mockSettings
}
