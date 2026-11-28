import { Link } from '@tanstack/react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import { SocialLinks } from '#/components/layout/social-links'
import { Container } from '#/components/ui/container'
import { Logo } from '#/components/ui/logo'
import { Skeleton } from '#/components/ui/skeleton'
import { useStoreSettingsQuery } from '#/hooks/use-store-settings-query'

export function SiteFooter() {
  const settingsQuery = useStoreSettingsQuery()
  const settings = settingsQuery.data
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 bg-primary text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="LUXORA home" className="inline-flex">
              <Logo inverted showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
              {settings?.description ??
                'Premium handbags for the modern Nigerian woman, curated with an eye for quiet luxury and everyday elegance.'}
            </p>
            <div className="mt-6">
              {settings ? (
                <SocialLinks socials={settings.socials} />
              ) : (
                <Skeleton className="h-10 w-32 bg-white/15" />
              )}
            </div>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent">
              Explore
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-5 flex flex-col gap-3"
            >
              <Link
                to="/"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                About LUXORA
              </Link>
              <Link
                to="/contact"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Contact
              </Link>
              <Link
                to="/cart"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Shopping cart
              </Link>
            </nav>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent">
              Contact
            </h2>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/75">
              {settings?.email ? (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-start gap-2 transition-colors hover:text-white"
                >
                  <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  <span>{settings.email}</span>
                </a>
              ) : null}
              {settings?.phone ? (
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-start gap-2 transition-colors hover:text-white"
                >
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                  />
                  <span>{settings.phone}</span>
                </a>
              ) : null}
              {settings?.address ? (
                <p className="flex items-start gap-2">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                  />
                  <span>{settings.address}</span>
                </p>
              ) : null}
              {settings &&
              !settings.email &&
              !settings.phone &&
              !settings.address ? (
                <p>Contact details are available on WhatsApp.</p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {settings?.storeName ?? 'LUXORA'}. All rights reserved.
          </p>
          <p>Elevate Your Style.</p>
        </div>
      </Container>
    </footer>
  )
}
