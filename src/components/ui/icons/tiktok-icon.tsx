import { cn } from '#/lib/cn'

interface IconProps {
  className?: string
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn('size-4', className)}
    >
      <path d="M16.7 5.8A5.6 5.6 0 0 1 15.2 2h-3.3v13.2a2.6 2.6 0 1 1-2.6-2.6c.25 0 .49.03.72.1V9.4a5.9 5.9 0 0 0-.72-.05 5.85 5.85 0 1 0 5.85 5.85V9a8.7 8.7 0 0 0 4.85 1.48V7.2a5.5 5.5 0 0 1-3.25-1.4Z" />
    </svg>
  )
}
