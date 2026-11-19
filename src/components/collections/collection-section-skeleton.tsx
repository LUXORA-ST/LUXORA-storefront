import { ProductGridSkeleton } from '#/components/products/product-grid-skeleton'
import { Container } from '#/components/ui/container'
import { Skeleton } from '#/components/ui/skeleton'

export function CollectionSectionSkeleton() {
  return (
    <section aria-hidden="true" className="border-y border-border">
      <Container>
        <div className="bg-background-deep px-5 py-10 sm:px-6 sm:py-12">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="mt-4 h-9 w-72 max-w-full" />
          <Skeleton className="mt-4 h-4 w-96 max-w-full" />
        </div>
      </Container>
      <Container className="py-8 sm:py-10">
        <ProductGridSkeleton count={4} />
      </Container>
    </section>
  )
}
