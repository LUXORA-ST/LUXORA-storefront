import { createRootRouteWithContext } from '@tanstack/react-router'
import { RootDocument } from '#/components/layout/root-document'
import { storeSettingsQueryOptions } from '#/hooks/queries/settings-queries'
import type { RouterContext } from '#/types/router'
import appCss from '../styles.css?url'

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      {
        title: 'LUXORA | Premium Handbags',
      },
      {
        name: 'description',
        content:
          'LUXORA is a premium Nigerian handbag storefront for considered, elegant pieces. Elevate your style.',
      },
      { name: 'theme-color', content: '#60394B' },
      { property: 'og:site_name', content: 'LUXORA' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: 'LUXORA | Premium Handbags' },
      {
        property: 'og:description',
        content:
          'Premium handbags for the modern Nigerian woman. Discover considered shapes, refined finishes and everyday elegance.',
      },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-title', content: 'LUXORA' },
      {
        name: 'apple-mobile-web-app-status-bar-style',
        content: 'black-translucent',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'manifest', href: '/manifest.webmanifest' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      {
        rel: 'apple-touch-icon',
        href: '/brand/apple-touch-icon-180x180.png',
      },
    ],
  }),
  loader: async ({ context }) => {
    await context.queryClient.prefetchQuery(storeSettingsQueryOptions())
  },
  shellComponent: RootDocument,
})
