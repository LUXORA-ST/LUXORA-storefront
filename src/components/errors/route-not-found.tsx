import { Link } from '@tanstack/react-router'
import { SearchX } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Container } from '#/components/ui/container'

export function RouteNotFound() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-border bg-surface px-6 py-14 text-center shadow-soft">
        <span className="mb-5 flex size-14 items-center justify-center rounded-full bg-background-deep text-primary">
          <SearchX aria-hidden="true" className="size-6" />
        </span>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
          Page not found
        </p>
        <h1 className="mt-3 font-display text-3xl text-ink">
          This page has wandered off
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          The page you are looking for may have moved, or the link may be out of
          date.
        </p>
        <Button asChild className="mt-7" size="sm">
          <Link to="/">Return to the collection</Link>
        </Button>
      </div>
    </Container>
  )
}
