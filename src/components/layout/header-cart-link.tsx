import { Link } from '@tanstack/react-router'
import { ShoppingCart } from 'lucide-react'
import { useCartHydrated } from '#/hooks/use-cart-hydrated'
import { getCartItemCount } from '#/lib/cart-calculations'
import { useCartStore } from '#/stores/cart-store'

export function HeaderCartLink() {
  const hasHydrated = useCartHydrated()
  const itemCount = useCartStore((state) => getCartItemCount(state.items))
  const visibleCount = hasHydrated ? itemCount : 0

  return (
    <Link
      to="/cart"
      aria-label={
        visibleCount > 0
          ? `Shopping cart, ${visibleCount} items`
          : 'Shopping cart'
      }
      className="relative flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-background-deep hover:text-primary"
    >
      <ShoppingCart aria-hidden="true" className="size-5" />
      {visibleCount > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[0.6rem] font-bold leading-none text-white">
          {visibleCount > 99 ? '99+' : visibleCount}
        </span>
      ) : null}
    </Link>
  )
}
