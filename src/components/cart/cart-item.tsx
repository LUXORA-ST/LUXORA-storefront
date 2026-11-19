import { Link } from '@tanstack/react-router'
import { Trash2 } from 'lucide-react'
import { ProductImage } from '#/components/products/product-image'
import { Badge } from '#/components/ui/badge'
import { IconButton } from '#/components/ui/icon-button'
import { Price } from '#/components/ui/price'
import { QuantityStepper } from '#/components/ui/quantity-stepper'
import { formatNaira } from '#/lib/format-currency'
import { useCartStore } from '#/stores/cart-store'
import type { CartItem as CartItemType } from '#/types/cart'

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <article className="flex gap-3 border-b border-border py-5 first:pt-0 last:border-0 last:pb-0 sm:gap-5">
      <Link
        to="/products/$productId"
        params={{ productId: item.productId }}
        aria-label={`View ${item.name}`}
        className="shrink-0"
      >
        <ProductImage
          src={item.imageUrl}
          alt={item.name}
          className="size-24 rounded-xl sm:size-28"
          imageClassName="p-2"
          sizes="112px"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to="/products/$productId"
              params={{ productId: item.productId }}
              className="line-clamp-2 font-sans text-sm font-semibold leading-5 text-ink transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
            <Price
              salePrice={item.salePrice}
              originalPrice={item.originalPrice}
              size="sm"
              className="mt-2"
            />
            {!item.isAvailable ? (
              <Badge tone="muted" className="mt-2">
                Unavailable
              </Badge>
            ) : null}
          </div>
          <IconButton
            label={`Remove ${item.name} from cart`}
            onClick={() => removeItem(item.productId)}
            className="shrink-0 text-ink-faint hover:text-danger"
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </IconButton>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
          <QuantityStepper
            value={item.quantity}
            onChange={(quantity) =>
              updateQuantity(item.productId, quantity)
            }
            disabled={!item.isAvailable}
            className="gap-1.5"
          />
          <div className="text-right">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-faint">
              Subtotal
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {formatNaira(item.salePrice * item.quantity)}
            </p>
          </div>
        </div>

        {!item.isAvailable ? (
          <p className="text-xs leading-5 text-danger">
            This piece is no longer available. Please remove it to continue
            with your order.
          </p>
        ) : null}
      </div>
    </article>
  )
}
