import { FacebookIcon } from '#/components/ui/icons/facebook-icon'
import { InstagramIcon } from '#/components/ui/icons/instagram-icon'
import { TikTokIcon } from '#/components/ui/icons/tiktok-icon'
import { SocialLink } from '#/components/layout/social-link'
import type { SocialLinkAppearance } from '#/components/layout/social-link'
import type { StoreSettings } from '#/types/store-settings'

interface SocialLinksProps {
  socials: StoreSettings['socials']
  appearance?: SocialLinkAppearance
}

export function SocialLinks({
  socials,
  appearance = 'onDark',
}: SocialLinksProps) {
  const links = [
    {
      href: socials.instagram,
      label: 'LUXORA on Instagram',
      icon: <InstagramIcon />,
    },
    {
      href: socials.facebook,
      label: 'LUXORA on Facebook',
      icon: <FacebookIcon />,
    },
    {
      href: socials.tiktok,
      label: 'LUXORA on TikTok',
      icon: <TikTokIcon />,
    },
  ].flatMap((link) => (link.href ? [{ ...link, href: link.href }] : []))

  if (links.length === 0) return null

  return (
    <div className="flex items-center gap-2">
      {links.map((link) => (
        <SocialLink
          key={link.label}
          href={link.href}
          label={link.label}
          appearance={appearance}
        >
          {link.icon}
        </SocialLink>
      ))}
    </div>
  )
}
