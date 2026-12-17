import type { ReactNode } from 'react'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SocialLinks } from '#/components/layout/social-links'
import { Button } from '#/components/ui/button'
import { Container } from '#/components/ui/container'
import { EmptyState } from '#/components/ui/empty-state'
import { WhatsAppIcon } from '#/components/ui/icons/whatsapp-icon'
import { Skeleton } from '#/components/ui/skeleton'
import { useStoreSettingsQuery } from '#/hooks/use-store-settings-query'
import { buildWhatsAppUrl } from '#/lib/build-whatsapp-url'
import { cn } from '#/lib/cn'

interface ContactCardProps {
  icon: ReactNode
  label: string
  value: string
  href?: string
  external?: boolean
}

function ContactCard({
  icon,
  label,
  value,
  href,
  external = false,
}: ContactCardProps) {
  const body = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background-deep text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-accent">
          {label}
        </p>
        <p className="mt-1 break-words text-sm leading-6 text-ink">{value}</p>
      </div>
    </>
  )

  if (!href) {
    return (
      <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5">
        {body}
      </div>
    )
  }

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary',
      )}
    >
      {body}
    </a>
  )
}

export function ContactPage() {
  const settingsQuery = useStoreSettingsQuery()
  const settings = settingsQuery.data
  const whatsappUrl = settings
    ? buildWhatsAppUrl(
        settings.whatsappNumber,
        `Hello ${settings.storeName}, I would like to speak with your team.`,
      )
    : null

  const hasContactDetails = Boolean(
    settings &&
    (whatsappUrl || settings.email || settings.phone || settings.address),
  )
  const hasSocialLinks = Boolean(
    settings &&
    (settings.socials.instagram ||
      settings.socials.facebook ||
      settings.socials.tiktok),
  )

  return (
    <>
      <section className="border-b border-border bg-background">
        <Container className="py-14 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
              Contact
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.98] text-ink sm:text-6xl">
              We would love to hear from you
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-ink-muted sm:text-lg">
              Questions about a piece, delivery or placing an order? Reach out
              and our team will be happy to help.
            </p>
            {whatsappUrl ? (
              <Button
                asChild
                size="lg"
                className="mt-8 bg-whatsapp hover:bg-whatsapp-strong"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-5" />
                  Chat with {settings?.storeName ?? 'LUXORA'} on WhatsApp
                </a>
              </Button>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="mb-8 max-w-2xl">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent">
              Reach us
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
              Every way to get in touch
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-muted sm:text-base">
              Use whichever contact method is most convenient for you.
            </p>
          </div>

          {settingsQuery.isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2" aria-busy="true">
              {[0, 1, 2, 3].map((item) => (
                <Skeleton key={item} className="h-24 rounded-2xl" />
              ))}
            </div>
          ) : null}

          {settings && hasContactDetails ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {whatsappUrl && settings.whatsappNumber ? (
                <ContactCard
                  icon={<WhatsAppIcon className="size-5" />}
                  label="WhatsApp number"
                  value={settings.whatsappNumber}
                  href={whatsappUrl}
                  external
                />
              ) : null}
              {settings.email ? (
                <ContactCard
                  icon={<Mail aria-hidden="true" className="size-5" />}
                  label="Email address"
                  value={settings.email}
                  href={`mailto:${settings.email}`}
                />
              ) : null}
              {settings.phone ? (
                <ContactCard
                  icon={<Phone aria-hidden="true" className="size-5" />}
                  label="Phone number"
                  value={settings.phone}
                  href={`tel:${settings.phone}`}
                />
              ) : null}
              {settings.address ? (
                <ContactCard
                  icon={<MapPin aria-hidden="true" className="size-5" />}
                  label="Address"
                  value={settings.address}
                />
              ) : null}
            </div>
          ) : null}

          {settings && !hasContactDetails ? (
            <EmptyState
              icon={MessageCircle}
              title="Contact details coming soon"
              description="Our contact channels are being updated. Please check back shortly."
            />
          ) : null}

          {settings && hasSocialLinks ? (
            <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-border bg-background-deep/40 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-xl text-ink">Follow LUXORA</p>
                <p className="mt-1 text-sm leading-6 text-ink-muted">
                  New pieces, styling notes and store updates.
                </p>
              </div>
              <SocialLinks socials={settings.socials} appearance="onLight" />
            </div>
          ) : null}
        </Container>
      </section>
    </>
  )
}
