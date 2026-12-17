import { cn } from '#/lib/cn'
import { formatNaira } from '#/lib/format-currency'

interface PriceProps {
  salePrice: number
  originalPrice: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const saleSizeClasses = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-2xl',
}

const originalSizeClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

export function Price({
  salePrice,
  originalPrice,
  size = 'md',
  className,
}: PriceProps) {
  return (
    <span className={cn('flex flex-col gap-1', className)}>
      <span
        className={cn(
          'font-semibold tracking-tight text-primary',
          saleSizeClasses[size],
        )}
      >
        {formatNaira(salePrice)}
      </span>
      {originalPrice > salePrice ? (
        <span
          className={cn(
            'text-ink-faint line-through',
            originalSizeClasses[size],
          )}
        >
          {formatNaira(originalPrice)}
        </span>
      ) : null}
    </span>
  )
}
