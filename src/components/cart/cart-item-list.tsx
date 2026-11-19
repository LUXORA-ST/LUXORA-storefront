import { CartItem } from '#/components/cart/cart-item'
import type { CartItem as CartItemType } from '#/types/cart'

interface CartItemListProps {
  items: CartItemType[]
}

export function CartItemList({ items }: CartItemListProps) {
  return (
    <div>
      {items.map((item) => (
        <CartItem key={item.productId} item={item} />
      ))}
    </div>
  )
}
