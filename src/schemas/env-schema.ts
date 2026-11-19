import { z } from 'zod'

export const envSchema = z.object({
  VITE_API_MODE: z.enum(['mock', 'live']).optional(),
  VITE_API_BASE_URL: z.string().optional(),
  VITE_STORE_WHATSAPP_NUMBER: z.string().optional(),
  VITE_STORE_EMAIL: z.string().optional(),
  VITE_STORE_PHONE: z.string().optional(),
  VITE_STORE_ADDRESS: z.string().optional(),
  VITE_STORE_INSTAGRAM_URL: z.string().optional(),
  VITE_STORE_FACEBOOK_URL: z.string().optional(),
  VITE_STORE_TIKTOK_URL: z.string().optional(),
})

export type EnvInput = z.infer<typeof envSchema>
