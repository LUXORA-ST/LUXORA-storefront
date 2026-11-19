import { Container } from '#/components/ui/container'
import { Skeleton } from '#/components/ui/skeleton'

export function ProductDetailSkeleton() {
  return (
    <Container
      aria-busy="true"
      aria-label="Loading product details"
      className="py-8 sm:py-12"
    >
      <Skeleton className="mb-7 h-4 w-56" />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-4">
          <Skeleton className="aspect-square w-full rounded-2xl sm:aspect-[4/5] lg:aspect-square" />
          <div className="grid grid-cols-3 gap-3">
            <Skeleton className="aspect-square rounded-xl" />
            <Skeleton className="aspect-square rounded-xl" />
            <Skeleton className="aspect-square rounded-xl" />
          </div>
        </div>
        <div>
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-14 rounded-full" />
          </div>
          <Skeleton className="mt-6 h-12 w-4/5" />
          <Skeleton className="mt-4 h-8 w-32" />
          <Skeleton className="mt-4 h-5 w-24" />
          <Skeleton className="mt-8 h-4 w-full" />
          <Skeleton className="mt-3 h-4 w-11/12" />
          <Skeleton className="mt-3 h-4 w-2/3" />
          <Skeleton className="mt-8 h-11 w-44 rounded-full" />
          <Skeleton className="mt-5 h-12 w-full rounded-full" />
          <Skeleton className="mt-8 h-32 w-full rounded-2xl" />
        </div>
      </div>
    </Container>
  )
}
