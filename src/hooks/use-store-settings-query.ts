import { useQuery } from '@tanstack/react-query'
import { storeSettingsQueryOptions } from '#/hooks/queries/settings-queries'

export function useStoreSettingsQuery() {
  return useQuery(storeSettingsQueryOptions())
}
