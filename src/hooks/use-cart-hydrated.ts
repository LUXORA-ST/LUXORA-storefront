import { useEffect } from 'react'
import { useCartStore } from '#/stores/cart-store'

export function useCartHydrated(): boolean {
  const hasHydrated = useCartStore((state) => state.hasHydrated)

  useEffect(() => {
    if (useCartStore.persist.hasHydrated()) return

    let cancelled = false

    async function hydrate() {
      try {
        await useCartStore.persist.rehydrate()
      } catch {
        useCartStore.setState({ hasHydrated: true })
      } finally {
        if (!cancelled) {
          useCartStore.setState({ hasHydrated: true })
        }
      }
    }

    void hydrate()

    return () => {
      cancelled = true
    }
  }, [])

  return hasHydrated
}
