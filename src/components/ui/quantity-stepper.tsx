import { Minus, Plus } from 'lucide-react'
import { cn } from '#/lib/cn'

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  disabled?: boolean
  label?: string
  className?: string
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
  label = 'Quantity',
  className,
}: QuantityStepperProps) {
  return (
    <div className={cn('flex gap-2 items-center', className)}>
      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
        {label}
      </span>
      <div className="inline-flex w-fit items-center rounded-full border border-border-strong bg-surface">
        <button
          type="button"
          aria-label="Decrease quantity"
          className="flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-background-deep disabled:opacity-35"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={disabled || value <= min}
        >
          <Minus aria-hidden="true" className="size-4" />
        </button>
        <span
          aria-live="polite"
          className="min-w-10 text-center text-sm font-semibold text-ink"
        >
          {value}
        </span>
        <button
          type="button"
          aria-label="Increase quantity"
          className="flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-background-deep disabled:opacity-35"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={disabled || value >= max}
        >
          <Plus aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  )
}
