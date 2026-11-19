import type { ButtonHTMLAttributes } from 'react'
import { Slot } from 'radix-ui'
import { cn } from '#/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'champagne'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-strong',
  secondary: 'bg-secondary text-ink hover:bg-secondary-soft',
  outline:
    'border border-border-strong bg-transparent text-ink hover:border-primary hover:text-primary',
  ghost: 'bg-transparent text-ink hover:bg-background-deep',
  champagne: 'bg-accent text-ink hover:bg-accent-soft',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[0.68rem] tracking-[0.12em]',
  md: 'h-11 px-6 text-xs tracking-[0.1em]',
  lg: 'h-12 px-8 text-sm tracking-[0.08em]',
  icon: 'size-10 p-0',
}

export function Button({
  asChild = false,
  variant = 'primary',
  size = 'md',
  className,
  type,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : 'button'

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold uppercase transition-colors duration-200 disabled:pointer-events-none disabled:opacity-45',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...(asChild ? {} : { type: type ?? 'button' })}
      {...props}
    />
  )
}
