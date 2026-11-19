import { Search } from 'lucide-react'
import { SearchResults } from '#/components/search/search-results'
import { Container } from '#/components/ui/container'
import { EmptyState } from '#/components/ui/empty-state'
import { useSearch } from '@tanstack/react-router'

export function SearchPage() {
  const { q } = useSearch({ from: '/search' })
  const query = q?.trim() ?? ''

  return (
    <Container className="py-10 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
          Search LUXORA
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
          {query ? 'Search results' : 'Find your next piece'}
        </h1>
        {query ? (
          <p className="mt-3 text-sm text-ink-muted">
            Showing results for{' '}
            <span className="font-semibold text-ink">“{query}”</span>
          </p>
        ) : (
          <p className="mt-3 text-sm text-ink-muted">
            Search by style, finish or silhouette using the search bar above.
          </p>
        )}
      </div>

      <div className="mt-8">
        {query ? (
          <SearchResults query={query} />
        ) : (
          <EmptyState
            icon={Search}
            title="Start with a search"
            description="Enter a handbag style, colour or detail in the search bar to explore the LUXORA collection."
          />
        )}
      </div>
    </Container>
  )
}
