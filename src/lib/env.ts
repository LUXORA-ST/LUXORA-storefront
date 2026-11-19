import { envSchema } from '#/schemas/env-schema'

const parsed = envSchema.safeParse(import.meta.env)
const values = parsed.success ? parsed.data : {}

function normalizeOptional(value: string | undefined): string | null {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

export function normalizeWhatsAppNumber(value: string | null): string | null {
  const digits = value?.replace(/\D/g, '') ?? ''
  if (!digits) return null
  if (digits.length === 11 && digits.startsWith('0')) {
    return `234${digits.slice(1)}`
  }
  return digits
}

const baseUrl = normalizeOptional(values.VITE_API_BASE_URL)
const requestedMode = values.VITE_API_MODE

export const env = {
  apiMode: requestedMode ?? (baseUrl ? 'live' : 'mock'),
  apiBaseUrl: baseUrl?.replace(/\/+$/, '') ?? '',
  store: {
    whatsappNumber: normalizeWhatsAppNumber(
      normalizeOptional(values.VITE_STORE_WHATSAPP_NUMBER),
    ),
    email: normalizeOptional(values.VITE_STORE_EMAIL),
    phone: normalizeOptional(values.VITE_STORE_PHONE),
    address: normalizeOptional(values.VITE_STORE_ADDRESS),
    socials: {
      instagram: normalizeOptional(values.VITE_STORE_INSTAGRAM_URL),
      facebook: normalizeOptional(values.VITE_STORE_FACEBOOK_URL),
      tiktok: normalizeOptional(values.VITE_STORE_TIKTOK_URL),
    },
  },
} as const
