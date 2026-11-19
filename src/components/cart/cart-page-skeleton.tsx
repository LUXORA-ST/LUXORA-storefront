import { CartItemSkeleton } from '#/components/cart/cart-item-skeleton'
import { Container } from '#/components/ui/container'
import { Skeleton } from '#/components/ui/skeleton'

export function CartPageSkeleton() {
  return (
    <Container
      aria-busy="true"
      aria-label="Loading shopping cart"
      className="py-10 sm:py-14"
    >
      <Skeleton className="h-10 w-64" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <CartItemSkeleton />
          <CartItemSkeleton />
        </div>
        <Skeleton className="h-80 w-full rounded-2xl" />
      </div>
    </Container>
  )
}
