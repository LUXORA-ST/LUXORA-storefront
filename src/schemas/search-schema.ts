import { z } from 'zod'

export const searchSchema = z.object({
  q: z.string().trim().max(80).optional().catch(undefined),
})

export const productSearchSchema = z.string().trim().min(1).max(80)
