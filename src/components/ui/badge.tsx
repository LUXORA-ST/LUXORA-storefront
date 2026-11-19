import type { HTMLAttributes } from 'react'
import { cn } from '#/lib/cn'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'sale' | 'muted' | 'success'
}

const toneClasses = {
  neutral: 'bg-background-deep text-ink',
  sale: 'bg-primary text-white',
  muted: 'bg-background-deep text-ink-muted',
  success: 'bg-success/10 text-success',
}

export function Badge({
  tone = 'neutral',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em]',
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  )
}
