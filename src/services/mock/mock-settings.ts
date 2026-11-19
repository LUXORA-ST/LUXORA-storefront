import { env } from '#/lib/env'
import type { StoreSettings } from '#/types/store-settings'

export const mockSettings: StoreSettings = {
  storeName: 'LUXORA',
  tagline: 'Elevate Your Style.',
  description:
    'Premium handbags for the modern Nigerian woman, curated with an eye for quiet luxury and everyday elegance.',
  whatsappNumber: env.store.whatsappNumber,
  email: env.store.email,
  phone: env.store.phone,
  address: env.store.address,
  socials: {
    instagram: env.store.socials.instagram ?? 'https://instagram.com',
    facebook: env.store.socials.facebook ?? 'https://facebook.com',
    tiktok: env.store.socials.tiktok ?? 'https://tiktok.com',
  },
  delivery: {
    heading: 'Delivery across Nigeria',
    description:
      'Orders are carefully packed and dispatched within 1-2 business days. Delivery timelines and fees are confirmed with you on WhatsApp before dispatch.',
  },
}
