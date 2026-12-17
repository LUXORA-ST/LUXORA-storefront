import type { ZodType } from 'zod'
import { env } from '#/lib/env'
import { ApiError } from '#/services/api-error'
import { handleMockRequest } from '#/services/mock/mock-router'

interface RequestOptions {
  method?: 'GET' | 'POST'
  signal?: AbortSignal
  body?: unknown
}

interface ParsedErrorPayload {
  code?: string
  detail?: string
}

function extractErrorDetail(detail: unknown): string | undefined {
  if (typeof detail === 'string' && detail.trim()) return detail

  if (Array.isArray(detail)) {
    const first = detail[0]
    if (first && typeof first === 'object' && 'msg' in first) {
      const message = first.msg
      if (typeof message === 'string' && message.trim()) return message
    }
  }

  return undefined
}

async function parseErrorPayload(
  response: Response,
): Promise<ParsedErrorPayload | null> {
  try {
    const payload: unknown = await response.json()
    if (!payload || typeof payload !== 'object') return null

    const record = payload as Record<string, unknown>
    const code =
      typeof record.code === 'string' && record.code.trim()
        ? record.code
        : undefined
    const detail = extractErrorDetail(record.detail)
    if (!code && !detail) return null
    return { code, detail }
  } catch {
    return null
  }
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
    const errorPayload = await parseErrorPayload(response)
    throw new ApiError(
      errorPayload?.detail ??
        (response.status === 404
          ? 'The requested item could not be found.'
          : 'The storefront could not load this content.'),
      response.status,
      errorPayload?.code ?? 'api_error',
    )
  }

  const payload: unknown = await response.json()
  return schema.parse(payload)
}
