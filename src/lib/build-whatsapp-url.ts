import { normalizeWhatsAppNumber } from '#/lib/env'

export function buildWhatsAppUrl(
  phoneNumber: string | null,
  message: string,
): string | null {
  const normalized = normalizeWhatsAppNumber(phoneNumber)
  if (!normalized) return null
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`
}
