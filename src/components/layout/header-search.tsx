import { useId, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import { cn } from '#/lib/cn'

interface HeaderSearchProps {
  className?: string
  autoFocus?: boolean
  onSubmitted?: () => void
}

export function HeaderSearch({
  className,
  autoFocus = false,
  onSubmitted,
}: HeaderSearchProps) {
  const navigate = useNavigate()
  const searchId = useId()
  const [value, setValue] = useState('')

  return (
    <form
      role="search"
      aria-label="Search products"
      className={cn('w-full', className)}
      onSubmit={(event) => {
        event.preventDefault()
        const query = value.trim()
        if (!query) return
        void navigate({ to: '/search', search: { q: query } })
        onSubmitted?.()
      }}
    >
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-faint"
        />
        <label htmlFor={searchId} className="sr-only">
          Search products
        </label>
        <input
          id={searchId}
          type="search"
          value={value}
          maxLength={80}
          autoFocus={autoFocus}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search handbags, clutches and more"
          className="h-11 w-full rounded-full border border-border-strong bg-surface pl-11 pr-12 text-sm text-ink placeholder:text-ink-faint focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Search products"
          className="absolute right-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-primary transition-colors hover:bg-background-deep"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </form>
  )
}
