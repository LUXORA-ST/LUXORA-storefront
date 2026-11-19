import { useEffect } from 'react'
import { useCartStore } from '#/stores/cart-store'

export function useCartHydrated(): boolean {
  const hasHydrated = useCartStore((state) => state.hasHydrated)

  useEffect(() => {
    if (!useCartStore.persist.hasHydrated()) {
      void useCartStore.persist.rehydrate()
    }
  }, [])

  return hasHydrated
}
