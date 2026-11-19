import type { z } from 'zod'
import type { storeSettingsSchema } from '#/schemas/store-settings-schema'

export type StoreSettings = z.infer<typeof storeSettingsSchema>
