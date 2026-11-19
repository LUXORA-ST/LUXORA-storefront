import { ProductCardSkeleton } from '#/components/products/product-card-skeleton'
import { cn } from '#/lib/cn'

interface ProductGridSkeletonProps {
  count?: number
  className?: string
}

export function ProductGridSkeleton({
  count = 4,
  className,
}: ProductGridSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4',
        className,
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  )
}
