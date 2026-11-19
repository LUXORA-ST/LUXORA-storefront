import { Skeleton } from '#/components/ui/skeleton'

export function CartItemSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex gap-4 border-b border-border py-5 first:pt-0"
    >
      <Skeleton className="size-24 shrink-0 rounded-xl sm:size-28" />
      <div className="flex-1 space-y-3 py-1">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-3.5 w-20" />
        <div className="flex items-center justify-between pt-3">
          <Skeleton className="h-10 w-32 rounded-full" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  )
}
