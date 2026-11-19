import { Link } from '@tanstack/react-router'
import { SearchX } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { EmptyState } from '#/components/ui/empty-state'

interface SearchEmptyStateProps {
  query: string
}

export function SearchEmptyState({ query }: SearchEmptyStateProps) {
  return (
    <EmptyState
      icon={SearchX}
      title={`No matches for “${query}”`}
      description="Try a different style, a broader search term, or explore the full LUXORA collection."
      action={
        <Button asChild variant="outline">
          <Link to="/">Browse collections</Link>
        </Button>
      }
    />
  )
}
