import { Truck } from 'lucide-react'
import { Skeleton } from '#/components/ui/skeleton'
import { useStoreSettingsQuery } from '#/hooks/use-store-settings-query'

export function DeliveryCard() {
  const settingsQuery = useStoreSettingsQuery()
  const delivery = settingsQuery.data?.delivery

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background-deep text-primary">
          <Truck aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          {delivery ? (
            <>
              <h2 className="text-sm font-semibold text-ink">
                {delivery.heading}
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                {delivery.description}
              </p>
            </>
          ) : settingsQuery.isLoading ? (
            <div className="space-y-2" aria-busy="true">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-5/6" />
            </div>
          ) : (
            <>
              <h2 className="text-sm font-semibold text-ink">
                Delivery information
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                Delivery details are confirmed with you on WhatsApp before your
                order is dispatched.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
