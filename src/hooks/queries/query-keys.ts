export const queryKeys = {
  settings: ['store-settings'] as const,
  collections: {
    feed: (limit: number) => ['collections', 'feed', limit] as const,
  },
  products: {
    collection: (collectionId: string) =>
      ['products', 'collection', collectionId] as const,
    search: (query: string) => ['products', 'search', query] as const,
    detail: (productId: string) =>
      ['products', 'detail', productId] as const,
    batch: (ids: string[]) => ['products', 'batch', ids.join(',')] as const,
  },
}
