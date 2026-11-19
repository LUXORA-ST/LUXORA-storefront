import { createFileRoute } from '@tanstack/react-router'
import { CartPage } from '#/components/cart/cart-page'

export const Route = createFileRoute('/cart')({
  head: () => ({
    meta: [
      { title: 'Shopping Cart | LUXORA' },
      {
        name: 'description',
        content:
          'Review your LUXORA shopping cart and send your order securely via WhatsApp.',
      },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: CartPage,
})
