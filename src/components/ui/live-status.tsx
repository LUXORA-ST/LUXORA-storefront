import { cn } from '#/lib/cn'

interface LiveStatusProps {
  message: string
  className?: string
}

export function LiveStatus({ message, className }: LiveStatusProps) {
  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(
        'text-sm text-success',
        !message && 'sr-only',
        className,
      )}
    >
      {message}
    </p>
  )
}
