import { Mail, MapPin, Phone } from 'lucide-react'
import { WhatsAppIcon } from '#/components/ui/icons/whatsapp-icon'
import { Button } from '#/components/ui/button'
import { Container } from '#/components/ui/container'
import { Skeleton } from '#/components/ui/skeleton'
import { useStoreSettingsQuery } from '#/hooks/use-store-settings-query'
import { buildWhatsAppUrl } from '#/lib/build-whatsapp-url'

export function AboutContact() {
  const settingsQuery = useStoreSettingsQuery()
  const settings = settingsQuery.data
  const whatsappUrl = settings
    ? buildWhatsAppUrl(
        settings.whatsappNumber,
        `Hello ${settings.storeName}, I would like to learn more about your handbags.`,
      )
    : null

  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="grid gap-10 rounded-3xl border border-border bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
              Contact
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-ink">
              We would love to hear from you
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-ink-muted">
              Questions about a piece, delivery or placing an order? Reach out
              and our team will be happy to help.
            </p>
            {whatsappUrl ? (
              <Button asChild className="mt-6 bg-whatsapp hover:bg-whatsapp-strong">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-5" />
                  Chat with LUXORA on WhatsApp
                </a>
              </Button>
            ) : null}
          </div>

          <div className="space-y-4">
            {settingsQuery.isLoading ? (
              <div className="space-y-3" aria-busy="true">
                <Skeleton className="h-14 w-full rounded-xl" />
                <Skeleton className="h-14 w-full rounded-xl" />
                <Skeleton className="h-14 w-full rounded-xl" />
              </div>
            ) : null}

            {settings?.email ? (
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm text-ink-muted transition-colors hover:border-primary hover:text-primary"
              >
                <Mail aria-hidden="true" className="size-4" />
                {settings.email}
              </a>
            ) : null}
            {settings?.phone ? (
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm text-ink-muted transition-colors hover:border-primary hover:text-primary"
              >
                <Phone aria-hidden="true" className="size-4" />
                {settings.phone}
              </a>
            ) : null}
            {settings?.address ? (
              <p className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm text-ink-muted">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                {settings.address}
              </p>
            ) : null}
            {settings &&
            !settings.email &&
            !settings.phone &&
            !settings.address &&
            !whatsappUrl ? (
              <p className="rounded-xl border border-border bg-background px-4 py-3 text-sm text-ink-muted">
                Contact details will be available soon.
              </p>
            ) : null}
            {settings && !whatsappUrl ? (
              <p className="text-xs leading-5 text-ink-faint">
                WhatsApp contact is not configured yet.
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  )
}
