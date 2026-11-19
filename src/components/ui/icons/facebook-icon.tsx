import { cn } from '#/lib/cn'

interface IconProps {
  className?: string
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn('size-4', className)}
    >
      <path d="M14.5 8.5H17V5h-2.5C11.9 5 10 6.9 10 9.5V12H7v3.5h3V22h4v-6.5h3l.5-3.5H14V9.5c0-.6.4-1 1-1Z" />
    </svg>
  )
}
