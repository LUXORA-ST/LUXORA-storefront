import { Link } from '@tanstack/react-router'
import { Dialog } from '#/components/ui/dialog'
import { HeaderSearch } from '#/components/layout/header-search'
import { PwaInstallButton } from '#/components/layout/pwa-install-button'

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About LUXORA' },
  { to: '/contact', label: 'Contact LUXORA' },
  { to: '/cart', label: 'Shopping cart' },
] as const

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const close = () => onOpenChange(false)

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Menu"
      description="Explore LUXORA."
      variant="sheet"
    >
      <HeaderSearch onSubmitted={close} />
      <nav aria-label="Mobile navigation" className="mt-8 flex flex-col">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={close}
            className="border-b border-border py-4 font-display text-2xl text-ink transition-colors hover:text-primary"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="mt-8">
        <PwaInstallButton />
      </div>
      <p className="mt-auto pt-10 text-xs uppercase tracking-[0.2em] text-ink-faint">
        Elevate Your Style
      </p>
    </Dialog>
  )
}
