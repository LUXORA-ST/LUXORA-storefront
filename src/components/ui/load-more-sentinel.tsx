import { useIntersectionSentinel } from '#/hooks/use-intersection-sentinel'
import { cn } from '#/lib/cn'

interface LoadMoreSentinelProps {
  onVisible: () => void
  enabled: boolean
  className?: string
}

export function LoadMoreSentinel({
  onVisible,
  enabled,
  className,
}: LoadMoreSentinelProps) {
  const ref = useIntersectionSentinel({ onIntersect: onVisible, enabled })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('h-px w-full', className)}
    />
  )
}
