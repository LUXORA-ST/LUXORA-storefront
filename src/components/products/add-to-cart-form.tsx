import { useEffect, useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { LiveStatus } from '#/components/ui/live-status'
import { QuantityStepper } from '#/components/ui/quantity-stepper'
import { useCartStore } from '#/stores/cart-store'
import type { Product } from '#/types/product'

interface AddToCartFormProps {
  product: Product
}

export function AddToCartForm({ product }: AddToCartFormProps) {
  const addItem = useCartStore((state) => state.addItem)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const timeout = window.setTimeout(() => setMessage(''), 3500)
    return () => window.clearTimeout(timeout)
  }, [message])

  return (
    <div className="space-y-5">
      <QuantityStepper
        value={quantity}
        onChange={setQuantity}
        disabled={!product.isAvailable}
      />
      <Button
        size="lg"
        className="w-full"
        disabled={!product.isAvailable}
        onClick={() => {
          addItem(product, quantity)
          setMessage(
            `${quantity} × ${product.name} added to your shopping cart.`,
          )
          setQuantity(1)
        }}
      >
        <ShoppingCart aria-hidden="true" className="size-4" />
        {product.isAvailable ? 'Add to Cart' : 'Sold out'}
      </Button>
      <LiveStatus message={message} />
    </div>
  )
}
