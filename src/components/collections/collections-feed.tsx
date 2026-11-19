import { PackageOpen } from 'lucide-react'
import { CollectionSection } from '#/components/collections/collection-section'
import { CollectionSectionSkeleton } from '#/components/collections/collection-section-skeleton'
import { Button } from '#/components/ui/button'
import { Container } from '#/components/ui/container'
import { EmptyState } from '#/components/ui/empty-state'
import { ErrorState } from '#/components/ui/error-state'
import { LoadMoreSentinel } from '#/components/ui/load-more-sentinel'
import { SectionHeading } from '#/components/ui/section-heading'
import { useCollectionsFeedQuery } from '#/hooks/use-collections-feed-query'
import { getErrorMessage } from '#/lib/get-error-message'

export function CollectionsFeed() {
  const feedQuery = useCollectionsFeedQuery()
  const collections = feedQuery.data.pages.flatMap((page) => page.items)
  const hasNextPage = feedQuery.hasNextPage

  return (
    <section aria-labelledby="collections-heading" className="py-14 sm:py-16">
      <Container>
        <SectionHeading
          eyebrow="The LUXORA edit"
          title="Curated for the way you live"
          description="Discover considered handbags arranged in seasonal edits, each piece chosen for its shape, finish and quiet elegance."
        />
        <span id="collections-heading" className="sr-only">
          Product collections
        </span>
      </Container>

      {collections.length === 0 ? (
        <Container className="mt-10">
          <EmptyState
            icon={PackageOpen}
            title="Our next edit is on its way"
            description="There are no collections to display right now. Please check back shortly."
          />
        </Container>
      ) : (
        <div className="mt-10 space-y-16">
          {collections.map((item) => (
            <CollectionSection key={item.collection.id} item={item} />
          ))}

          {feedQuery.isFetchingNextPage ? (
            <CollectionSectionSkeleton />
          ) : null}

          {feedQuery.isFetchNextPageError ? (
            <Container>
              <ErrorState
                title="Could not load more collections"
                message={getErrorMessage(feedQuery.error)}
                onRetry={() => void feedQuery.refetch()}
              />
            </Container>
          ) : null}

          {hasNextPage ? (
            <Container className="flex flex-col items-center gap-4">
              <LoadMoreSentinel
                enabled={!feedQuery.isFetchingNextPage}
                onVisible={() => void feedQuery.fetchNextPage()}
              />
              <Button
                size="sm"
                variant="outline"
                disabled={feedQuery.isFetchingNextPage}
                onClick={() => void feedQuery.fetchNextPage()}
              >
                Load more collections
              </Button>
            </Container>
          ) : null}
        </div>
      )}
    </section>
  )
}
