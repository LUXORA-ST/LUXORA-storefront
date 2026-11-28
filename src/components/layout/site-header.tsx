import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu } from 'lucide-react'
import { HeaderCartLink } from '#/components/layout/header-cart-link'
import { HeaderSearch } from '#/components/layout/header-search'
import { MobileNav } from '#/components/layout/mobile-nav'
import { PwaInstallButton } from '#/components/layout/pwa-install-button'
import { Container } from '#/components/ui/container'
import { IconButton } from '#/components/ui/icon-button'
import { Logo } from '#/components/ui/logo'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <Container className="flex h-[4.5rem] items-center gap-3 lg:h-20 lg:gap-8">
        <div className="lg:hidden">
          <IconButton
            label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden="true" className="size-5" />
          </IconButton>
        </div>

        <Link to="/" aria-label="LUXORA home" className="shrink-0 rounded-sm">
          <Logo showTagline />
        </Link>

        <div className="hidden min-w-0 flex-1 px-6 lg:block">
          <HeaderSearch />
        </div>

        <nav
          aria-label="Main navigation"
          className="ml-auto flex items-center gap-1 sm:gap-2"
        >
          <Link
            to="/about"
            className="hidden rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-primary md:inline-flex"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hidden rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-primary md:inline-flex"
          >
            Contact
          </Link>
          <div className="hidden sm:block">
            <PwaInstallButton />
          </div>
          <HeaderCartLink />
        </nav>
      </Container>

      <Container className="pb-4 lg:hidden">
        <HeaderSearch />
      </Container>

      <MobileNav open={menuOpen} onOpenChange={setMenuOpen} />
    </header>
  )
}
