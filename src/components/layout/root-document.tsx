import type { ReactNode } from 'react'
import { HeadContent, Scripts } from '@tanstack/react-router'
import { CartHydrator } from '#/components/layout/cart-hydrator'
import { PwaInstallProvider } from '#/components/layout/pwa-install-provider'
import { PwaRegistrar } from '#/components/layout/pwa-registrar'
import { SiteFooter } from '#/components/layout/site-footer'
import { SiteHeader } from '#/components/layout/site-header'
import { SkipLink } from '#/components/layout/skip-link'

interface RootDocumentProps {
  children: ReactNode
}

export function RootDocument({ children }: RootDocumentProps) {
  return (
    <html lang="en-NG">
      <head>
        <HeadContent />
      </head>
      <body>
        <PwaInstallProvider>
          <SkipLink />
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <CartHydrator />
          <PwaRegistrar />
        </PwaInstallProvider>
        <Scripts />
      </body>
    </html>
  )
}
