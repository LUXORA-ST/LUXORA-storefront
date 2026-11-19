import { ProductGridSkeleton } from '#/components/products/product-grid-skeleton'
import { Skeleton } from '#/components/ui/skeleton'

export function SearchResultsSkeleton() {
  return (
    <div aria-busy="true" className="space-y-5">
      <Skeleton className="h-4 w-32" />
      <ProductGridSkeleton count={8} />
    </div>
  )
}
