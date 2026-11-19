import type { ReactNode } from 'react'
import { cn } from '#/lib/cn'

interface SocialLinkProps {
  href: string
  label: string
  children: ReactNode
  className?: string
}

export function SocialLink({
  href,
  label,
  children,
  className,
}: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        'flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-accent hover:text-accent',
        className,
      )}
    >
      {children}
    </a>
  )
}
