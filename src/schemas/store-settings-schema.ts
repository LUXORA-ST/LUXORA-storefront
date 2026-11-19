import { z } from 'zod'

export const storeSettingsSchema = z.object({
  storeName: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string(),
  whatsappNumber: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  address: z.string().nullable(),
  socials: z.object({
    instagram: z.string().nullable(),
    facebook: z.string().nullable(),
    tiktok: z.string().nullable(),
  }),
  delivery: z.object({
    heading: z.string().min(1),
    description: z.string().min(1),
  }),
})
