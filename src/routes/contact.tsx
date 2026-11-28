import { createFileRoute } from '@tanstack/react-router'
import { ContactPage } from '#/components/contact/contact-page'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact LUXORA | Premium Nigerian Handbags' },
      {
        name: 'description',
        content:
          'Contact LUXORA about a piece, delivery or an order. Chat on WhatsApp, email us or find our phone number and address here.',
      },
      { property: 'og:title', content: 'Contact LUXORA' },
      {
        property: 'og:description',
        content:
          'Reach the LUXORA team on WhatsApp, email or phone for help with pieces, delivery and orders.',
      },
    ],
  }),
  component: ContactPage,
})
