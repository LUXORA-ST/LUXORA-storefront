import { queryOptions } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import { fetchStoreSettings } from '#/services/settings-service'

export function storeSettingsQueryOptions() {
  return queryOptions({
    queryKey: queryKeys.settings,
    queryFn: ({ signal }) => fetchStoreSettings(signal),
    staleTime: 5 * 60_000,
  })
}
