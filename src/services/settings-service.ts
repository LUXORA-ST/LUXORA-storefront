import { storeSettingsSchema } from '#/schemas/store-settings-schema'
import { apiRequest } from '#/services/http-client'
import type { StoreSettings } from '#/types/store-settings'

export function fetchStoreSettings(
  signal?: AbortSignal,
): Promise<StoreSettings> {
  return apiRequest('/settings', storeSettingsSchema, { signal })
}
