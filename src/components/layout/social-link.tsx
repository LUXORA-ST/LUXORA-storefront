import type { ReactNode } from 'react'
import { cn } from '#/lib/cn'

export type SocialLinkAppearance = 'onDark' | 'onLight'

const appearanceClasses: Record<SocialLinkAppearance, string> = {
  onDark: 'border-white/20 text-white hover:border-accent hover:text-accent',
  onLight:
    'border-border-strong text-ink hover:border-primary hover:text-primary',
}

interface SocialLinkProps {
  href: string
  label: string
  children: ReactNode
  appearance?: SocialLinkAppearance
  className?: string
}

export function SocialLink({
  href,
  label,
  children,
  appearance = 'onDark',
  className,
}: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        'flex size-10 items-center justify-center rounded-full border transition-colors',
        appearanceClasses[appearance],
        className,
      )}
    >
      {children}
    </a>
  )
}
