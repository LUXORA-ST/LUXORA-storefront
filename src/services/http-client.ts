import type { ZodType } from 'zod'
import { env } from '#/lib/env'
import { ApiError } from '#/services/api-error'
import { handleMockRequest } from '#/services/mock/mock-router'

interface RequestOptions {
  method?: 'GET' | 'POST'
  signal?: AbortSignal
  body?: unknown
}

export async function apiRequest<T>(
  path: string,
  schema: ZodType<T>,
  options: RequestOptions = {},
): Promise<T> {
  if (env.apiMode === 'mock') {
    return handleMockRequest(path, schema, { signal: options.signal })
  }

  if (!env.apiBaseUrl) {
    throw new ApiError(
      'The storefront API is not configured.',
      500,
      'missing_api_base_url',
    )
  }

  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    body: options.body ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  })

  if (!response.ok) {
    throw new ApiError(
      response.status === 404
        ? 'The requested item could not be found.'
        : 'The storefront could not load this content.',
      response.status,
    )
  }

  const payload: unknown = await response.json()
  return schema.parse(payload)
}
