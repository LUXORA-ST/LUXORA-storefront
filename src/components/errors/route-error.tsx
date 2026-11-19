import type { ErrorComponentProps } from '@tanstack/react-router'
import { AlertCircle } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import { Container } from '#/components/ui/container'
import { getErrorMessage } from '#/lib/get-error-message'

export function RouteError({ error, reset }: ErrorComponentProps) {
  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-border bg-surface px-6 py-14 text-center shadow-soft">
        <span className="mb-5 flex size-14 items-center justify-center rounded-full bg-background-deep text-danger">
          <AlertCircle aria-hidden="true" className="size-6" />
        </span>
        <h1 className="font-display text-3xl text-ink">
          We could not load this page
        </h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          {getErrorMessage(error, 'Please try again in a moment.')}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button size="sm" onClick={reset}>
            Try again
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </div>
    </Container>
  )
}
