import { createFileRoute } from '@tanstack/react-router'
import { AboutPage } from '#/components/about/about-page'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: 'About LUXORA | Premium African Handbags' },
      {
        name: 'description',
        content:
          'Discover the LUXORA story: an African handbag house built around considered design, quiet luxury and pieces made for everyday elegance.',
      },
      { property: 'og:title', content: 'About LUXORA' },
      {
        property: 'og:description',
        content:
          'Quiet luxury, made for you. Learn about the LUXORA handbag collection and brand philosophy.',
      },
    ],
  }),
  component: AboutPage,
})
