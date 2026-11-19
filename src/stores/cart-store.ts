import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { CartItem } from '#/types/cart'
import type { Product } from '#/types/product'

interface CartState {
  items: CartItem[]
  hasHydrated: boolean
  addItem: (product: Product, quantity: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  syncProducts: (products: Product[]) => void
  setHasHydrated: (hasHydrated: boolean) => void
}

const MAX_QUANTITY = 99

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)))
}

function toCartItem(product: Product, quantity: number): CartItem {
  return {
    productId: product.id,
    name: product.name,
    imageUrl: product.images[0]?.url ?? '',
    salePrice: product.salePrice,
    originalPrice: product.originalPrice,
    quantity: clampQuantity(quantity),
    isAvailable: product.isAvailable,
  }
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hasHydrated: false,

      addItem: (product, quantity) => {
        if (!product.isAvailable) return

        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === product.id,
          )

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? {
                      ...item,
                      quantity: clampQuantity(item.quantity + quantity),
                    }
                  : item,
              ),
            }
          }

          return {
            items: [...state.items, toCartItem(product, quantity)],
          }
        })
      },

      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: clampQuantity(quantity) }
              : item,
          ),
        }))
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }))
      },

      syncProducts: (products) => {
        set((state) => {
          const productsById = new Map(
            products.map((product) => [product.id, product]),
          )

          return {
            items: state.items.map((item) => {
              const product = productsById.get(item.productId)
              if (!product) {
                return { ...item, isAvailable: false }
              }

              return {
                ...item,
                name: product.name,
                imageUrl: product.images[0]?.url ?? item.imageUrl,
                salePrice: product.salePrice,
                originalPrice: product.originalPrice,
                isAvailable: product.isAvailable,
              }
            }),
          }
        })
      },

      setHasHydrated: (hasHydrated) => {
        set({ hasHydrated })
      },
    }),
    {
      name: 'luxora-cart-v1',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    },
  ),
)
