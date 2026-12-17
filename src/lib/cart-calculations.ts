import type { CartItem, CartSummary } from '#/types/cart'

export function getCartSummary(items: CartItem[]): CartSummary {
  return items.reduce<CartSummary>(
    (summary, item) => {
      if (!item.isAvailable) {
        return {
          ...summary,
          uniqueCount: summary.uniqueCount + 1,
          unavailableCount: summary.unavailableCount + 1,
        }
      }

      return {
        uniqueCount: summary.uniqueCount + 1,
        totalQuantity: summary.totalQuantity + item.quantity,
        totalAmount: summary.totalAmount + item.salePrice * item.quantity,
        unavailableCount: summary.unavailableCount,
      }
    },
    {
      uniqueCount: 0,
      totalQuantity: 0,
      totalAmount: 0,
      unavailableCount: 0,
    },
  )
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce(
    (count, item) => (item.isAvailable ? count + item.quantity : count),
    0,
  )
}
