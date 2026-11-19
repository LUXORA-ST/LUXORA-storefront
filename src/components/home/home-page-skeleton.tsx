import { CollectionSectionSkeleton } from '#/components/collections/collection-section-skeleton'
import { Container } from '#/components/ui/container'
import { Skeleton } from '#/components/ui/skeleton'

export function HomePageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading storefront">
      <section className="border-b border-border">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div>
            <Skeleton className="h-8 w-64 max-w-full rounded-full" />
            <Skeleton className="mt-7 h-16 w-4/5" />
            <Skeleton className="mt-3 h-16 w-2/3" />
            <Skeleton className="mt-7 h-5 w-full max-w-xl" />
            <Skeleton className="mt-3 h-5 w-3/4 max-w-lg" />
            <div className="mt-8 flex gap-3">
              <Skeleton className="h-12 w-48 rounded-full" />
              <Skeleton className="h-12 w-32 rounded-full" />
            </div>
          </div>
          <Skeleton className="mx-auto aspect-[4/5] w-full max-w-md rounded-[1.5rem]" />
        </Container>
      </section>
      <div className="space-y-16 py-14">
        <CollectionSectionSkeleton />
        <CollectionSectionSkeleton />
      </div>
    </div>
  )
}
