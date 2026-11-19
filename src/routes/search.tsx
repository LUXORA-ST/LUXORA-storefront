import { createFileRoute } from '@tanstack/react-router'
import { SearchPage } from '#/components/search/search-page'
import { productSearchQueryOptions } from '#/hooks/queries/products-queries'
import { searchSchema } from '#/schemas/search-schema'

export const Route = createFileRoute('/search')({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ q: search.q ?? '' }),
  loader: async ({ context, deps }) => {
    if (!deps.q) return
    await context.queryClient.prefetchInfiniteQuery(
      productSearchQueryOptions(deps.q),
    )
  },
  head: () => ({
    meta: [
      { title: 'Search | LUXORA' },
      {
        name: 'description',
        content: 'Search the LUXORA collection of premium handbags.',
      },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: SearchPage,
})
