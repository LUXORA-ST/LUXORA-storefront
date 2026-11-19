import { useEffect, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { productsByIdsQueryOptions } from '#/hooks/queries/products-queries'
import { useCartStore } from '#/stores/cart-store'

export function useCartSync() {
  const items = useCartStore((state) => state.items)
  const syncProducts = useCartStore((state) => state.syncProducts)

  const productIds = useMemo(
    () => [...new Set(items.map((item) => item.productId))],
    [items],
  )

  const productsQuery = useQuery(productsByIdsQueryOptions(productIds))

  useEffect(() => {
    if (!productsQuery.data) return
    syncProducts(productsQuery.data)
  }, [productsQuery.data, syncProducts])

  return {
    isSyncing: productsQuery.isLoading,
    syncError: productsQuery.error,
  }
}
