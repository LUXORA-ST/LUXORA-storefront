import { ProductGrid } from '#/components/products/product-grid'
import { ProductGridSkeleton } from '#/components/products/product-grid-skeleton'
import { SearchEmptyState } from '#/components/search/search-empty-state'
import { SearchResultsSkeleton } from '#/components/search/search-results-skeleton'
import { Button } from '#/components/ui/button'
import { ErrorState } from '#/components/ui/error-state'
import { LoadMoreSentinel } from '#/components/ui/load-more-sentinel'
import { useProductSearchQuery } from '#/hooks/use-product-search-query'
import { getErrorMessage } from '#/lib/get-error-message'

interface SearchResultsProps {
  query: string
}

export function SearchResults({ query }: SearchResultsProps) {
  const resultsQuery = useProductSearchQuery(query)
  const products =
    resultsQuery.data?.pages.flatMap((page) => page.items) ?? []

  if (resultsQuery.isLoading) {
    return <SearchResultsSkeleton />
  }

  if (resultsQuery.isError && products.length === 0) {
    return (
      <ErrorState
        title="Search is unavailable"
        message={getErrorMessage(resultsQuery.error)}
        onRetry={() => void resultsQuery.refetch()}
      />
    )
  }

  if (products.length === 0) {
    return <SearchEmptyState query={query} />
  }

  return (
    <div aria-busy={resultsQuery.isFetchingNextPage} className="space-y-6">
      <p className="text-sm text-ink-muted">
        {products.length} {products.length === 1 ? 'piece' : 'pieces'} found
      </p>
      <ProductGrid products={products} />

      {resultsQuery.isFetchingNextPage ? (
        <ProductGridSkeleton count={4} />
      ) : null}

      {resultsQuery.isFetchNextPageError ? (
        <ErrorState
          title="Could not load more results"
          message={getErrorMessage(resultsQuery.error)}
          onRetry={() => void resultsQuery.refetch()}
          className="py-8"
        />
      ) : null}

      {resultsQuery.hasNextPage ? (
        <div className="flex flex-col items-center gap-4 pt-2">
          <LoadMoreSentinel
            enabled={
              !resultsQuery.isFetchingNextPage
            }
            onVisible={() => void resultsQuery.fetchNextPage()}
          />
          <Button
            size="sm"
            variant="outline"
            disabled={resultsQuery.isFetchingNextPage}
            onClick={() => void resultsQuery.fetchNextPage()}
          >
            Load more results
          </Button>
        </div>
      ) : null}
    </div>
  )
}
