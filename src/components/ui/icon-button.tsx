import type { ReactNode } from 'react'
import { Button } from '#/components/ui/button'
import type { ButtonProps } from '#/components/ui/button'
import { cn } from '#/lib/cn'

interface IconButtonProps extends Omit<ButtonProps, 'children' | 'size'> {
  label: string
  children: ReactNode
}

export function IconButton({
  label,
  children,
  className,
  variant = 'ghost',
  ...props
}: IconButtonProps) {
  return (
    <Button
      aria-label={label}
      size="icon"
      variant={variant}
      className={cn('rounded-full', className)}
      {...props}
    >
      {children}
    </Button>
  )
}
