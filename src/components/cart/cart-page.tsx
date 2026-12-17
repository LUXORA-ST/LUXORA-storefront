import { CartEmptyState } from '#/components/cart/cart-empty-state'
import { CartItemList } from '#/components/cart/cart-item-list'
import { CartPageSkeleton } from '#/components/cart/cart-page-skeleton'
import { CartSummary } from '#/components/cart/cart-summary'
import { CartUnavailableNotice } from '#/components/cart/cart-unavailable-notice'
import { Container } from '#/components/ui/container'
import { useCartHydrated } from '#/hooks/use-cart-hydrated'
import { useCartSync } from '#/hooks/use-cart-sync'
import { getCartSummary } from '#/lib/cart-calculations'
import { getErrorMessage } from '#/lib/get-error-message'
import { useCartStore } from '#/stores/cart-store'

export function CartPage() {
  const hasHydrated = useCartHydrated()
  const items = useCartStore((state) => state.items)
  const { isSyncing, syncError } = useCartSync()

  if (!hasHydrated) {
    return <CartPageSkeleton />
  }

  const summary = getCartSummary(items)

  return (
    <Container className="py-10 sm:py-14">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
            Your selection
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
            Shopping Cart
          </h1>
        </div>
        {items.length > 0 ? (
          <p className="text-sm text-ink-muted">
            {summary.uniqueCount}{' '}
            {summary.uniqueCount === 1 ? 'piece' : 'pieces'} selected
          </p>
        ) : null}
      </div>

      {items.length === 0 ? (
        <div className="mt-8">
          <CartEmptyState />
        </div>
      ) : (
        <div className="mt-5 grid items-start gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
          <div className="space-y-5">
            <CartUnavailableNotice count={summary.unavailableCount} />

            {isSyncing ? (
              <p role="status" className="text-xs text-ink-faint">
                Refreshing prices and availability…
              </p>
            ) : null}

            {syncError ? (
              <p
                role="status"
                className="rounded-xl border border-border bg-surface px-4 py-3 text-xs text-ink-muted"
              >
                We could not refresh the latest prices right now. Your saved
                cart is still available. {getErrorMessage(syncError)}
              </p>
            ) : null}

            <div className="rounded-2xl border border-border bg-surface p-4 sm:p-6">
              <CartItemList items={items} />
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <CartSummary items={items} summary={summary} />
          </div>
        </div>
      )}
    </Container>
  )
}
