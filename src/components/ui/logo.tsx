import { cn } from '#/lib/cn'

interface LogoProps {
  className?: string
  inverted?: boolean
  showTagline?: boolean
}

export function Logo({
  className,
  inverted = false,
  showTagline = false,
}: LogoProps) {
  return (
    <span className={cn('inline-flex flex-col', className)}>
      <span
        className={cn(
          'font-display text-[1.75rem] leading-none tracking-[0.2em]',
          inverted ? 'text-white' : 'text-primary',
        )}
      >
        LUXORA
      </span>
      {showTagline ? (
        <span
          className={cn(
            'mt-1 text-[0.6rem] font-medium uppercase tracking-[0.28em]',
            inverted ? 'text-white/70' : 'text-ink-muted',
          )}
        >
          Elevate Your Style
        </span>
      ) : null}
    </span>
  )
}
