import { PackageOpen } from 'lucide-react'
import { CollectionHeading } from '#/components/collections/collection-heading'
import { ProductGrid } from '#/components/products/product-grid'
import { ProductGridSkeleton } from '#/components/products/product-grid-skeleton'
import { Button } from '#/components/ui/button'
import { Container } from '#/components/ui/container'
import { EmptyState } from '#/components/ui/empty-state'
import { ErrorState } from '#/components/ui/error-state'
import { LoadMoreSentinel } from '#/components/ui/load-more-sentinel'
import { useCollectionProductsQuery } from '#/hooks/use-collection-products-query'
import { getErrorMessage } from '#/lib/get-error-message'
import type { CollectionFeedItem } from '#/types/collection'

interface CollectionSectionProps {
  item: CollectionFeedItem
}

export function CollectionSection({ item }: CollectionSectionProps) {
  const productsQuery = useCollectionProductsQuery({
    collectionId: item.collection.id,
    initialPage: item.products,
  })

  const products = productsQuery.data.pages.flatMap((page) => page.items)
  const hasNextPage = productsQuery.hasNextPage

  return (
    <section
      aria-labelledby={`collection-${item.collection.id}`}
      className="border-y border-border bg-background"
    >
      <div id={`collection-${item.collection.id}`}>
        <CollectionHeading collection={item.collection} />
      </div>

      <Container className="py-8 sm:py-10">
        {products.length === 0 ? (
          <EmptyState
            icon={PackageOpen}
            title="This collection is being curated"
            description="New pieces will appear here soon. Explore the rest of the LUXORA collection in the meantime."
          />
        ) : (
          <div
            aria-busy={productsQuery.isFetchingNextPage}
            className="space-y-6"
          >
            <ProductGrid products={products} />

            {productsQuery.isFetchingNextPage ? (
              <ProductGridSkeleton count={3} />
            ) : null}

            {productsQuery.isFetchNextPageError ? (
              <ErrorState
                title="Could not load more pieces"
                message={getErrorMessage(productsQuery.error)}
                onRetry={() => void productsQuery.refetch()}
                className="py-8"
              />
            ) : null}

            {hasNextPage ? (
              <div className="flex flex-col items-center gap-4 pt-2">
                <LoadMoreSentinel
                  enabled={!productsQuery.isFetchingNextPage}
                  onVisible={() => void productsQuery.fetchNextPage()}
                />
                <Button
                  size="sm"
                  variant="outline"
                  disabled={productsQuery.isFetchingNextPage}
                  onClick={() => void productsQuery.fetchNextPage()}
                >
                  Load more pieces
                </Button>
              </div>
            ) : null}
          </div>
        )}
      </Container>
    </section>
  )
}
