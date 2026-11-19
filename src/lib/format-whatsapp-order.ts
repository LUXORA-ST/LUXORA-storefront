import { formatNaira } from '#/lib/format-currency'
import {
  getAbsoluteImageUrl,
  getAbsoluteProductUrl,
} from '#/lib/get-product-url'
import type { CartItem } from '#/types/cart'
import type { StoreSettings } from '#/types/store-settings'

interface WhatsAppOrderInput {
  items: CartItem[]
  settings: StoreSettings
}

export function formatWhatsAppOrder({
  items,
  settings,
}: WhatsAppOrderInput): string {
  const availableItems = items.filter((item) => item.isAvailable)
  const total = availableItems.reduce(
    (sum, item) => sum + item.salePrice * item.quantity,
    0,
  )

  const lines: string[] = [
    `Hello ${settings.storeName}, I would like to place an order.`,
    '',
  ]

  availableItems.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.name}`,
      `Quantity: ${item.quantity}`,
      `Unit price: ${formatNaira(item.salePrice)}`,
      `Subtotal: ${formatNaira(item.salePrice * item.quantity)}`,
      `Product link: ${getAbsoluteProductUrl(item.productId)}`,
      `Product image: ${getAbsoluteImageUrl(item.imageUrl)}`,
      '',
    )
  })

  lines.push(
    `Order total: ${formatNaira(total)}`,
    '',
    'Please confirm availability, delivery details and payment arrangements.',
    'Thank you.',
  )

  return lines.join('\n')
}
