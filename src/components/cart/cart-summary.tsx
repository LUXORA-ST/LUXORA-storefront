import { Button } from '#/components/ui/button'
import { WhatsAppIcon } from '#/components/ui/icons/whatsapp-icon'
import { useStoreSettingsQuery } from '#/hooks/use-store-settings-query'
import { buildWhatsAppUrl } from '#/lib/build-whatsapp-url'
import { formatNaira } from '#/lib/format-currency'
import { formatWhatsAppOrder } from '#/lib/format-whatsapp-order'
import type { CartItem, CartSummary as CartSummaryType } from '#/types/cart'

interface CartSummaryProps {
  items: CartItem[]
  summary: CartSummaryType
}

export function CartSummary({ items, summary }: CartSummaryProps) {
  const settingsQuery = useStoreSettingsQuery()
  const settings = settingsQuery.data
  const hasUnavailableItems = summary.unavailableCount > 0
  const canOrder =
    Boolean(settings?.whatsappNumber) &&
    summary.totalQuantity > 0 &&
    !hasUnavailableItems

  function handleWhatsAppOrder() {
    if (!settings) return
    const message = formatWhatsAppOrder({ items, settings })
    const url = buildWhatsAppUrl(settings.whatsappNumber, message)
    if (!url) return
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <aside className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <h2 className="font-display text-2xl text-ink">Order summary</h2>
      <dl className="mt-5 space-y-3 border-b border-border pb-5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-ink-muted">Unique products</dt>
          <dd className="font-semibold text-ink">{summary.uniqueCount}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-ink-muted">Total quantity</dt>
          <dd className="font-semibold text-ink">{summary.totalQuantity}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-ink-muted">Total amount</dt>
          <dd className="font-semibold text-ink">
            {formatNaira(summary.totalAmount)}
          </dd>
        </div>
      </dl>

      <div className="mt-5">
        <Button
          size="lg"
          className="w-full bg-whatsapp hover:bg-whatsapp-strong"
          disabled={!canOrder}
          onClick={handleWhatsAppOrder}
        >
          <WhatsAppIcon className="size-5" />
          Send Order via WhatsApp
        </Button>
        <p className="mt-3 text-center text-xs leading-5 text-ink-muted">
          You will be redirected to WhatsApp to confirm availability, delivery
          and payment. Your cart will remain saved.
        </p>
        {!settings?.whatsappNumber && !settingsQuery.isLoading ? (
          <p className="mt-3 text-center text-xs text-danger">
            WhatsApp ordering is not configured yet.
          </p>
        ) : null}
        {hasUnavailableItems ? (
          <p className="mt-3 text-center text-xs text-danger">
            Remove unavailable items to send your order.
          </p>
        ) : null}
      </div>
    </aside>
  )
}
