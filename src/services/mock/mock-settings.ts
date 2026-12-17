import { env } from '#/lib/env'
import type { StoreSettings } from '#/types/store-settings'

export const mockSettings: StoreSettings = {
  storeName: 'LUXORA',
  tagline: 'Elevate Your Style.',
  description:
    'Premium handbags for the modern Nigerian woman, curated with an eye for quiet luxury and everyday elegance.',
  whatsappNumber: env.store.whatsappNumber ?? '+234 801 234 5678',
  email: env.store.email ?? 'hello@luxora.ng',
  phone: env.store.phone ?? '+234 801 234 5678',
  address: env.store.address ?? 'Lekki Phase 1, Lagos, Nigeria',
  socials: {
    instagram: env.store.socials.instagram ?? 'https://instagram.com/luxora',
    facebook: env.store.socials.facebook ?? 'https://facebook.com/luxora',
    tiktok: env.store.socials.tiktok ?? 'https://tiktok.com/@luxora',
  },
  delivery: {
    heading: 'Delivery across Nigeria',
    description:
      'Orders are carefully packed and dispatched within 1-2 business days. Delivery timelines and fees are confirmed with you on WhatsApp before dispatch.',
  },
}
