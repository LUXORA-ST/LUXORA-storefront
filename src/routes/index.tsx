import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '#/components/home/home-page'
import { HomePageSkeleton } from '#/components/home/home-page-skeleton'
import { collectionsFeedQueryOptions } from '#/hooks/queries/collections-queries'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'LUXORA | Premium Handbags' },
      {
        name: 'description',
        content:
          'Discover premium women’s handbags at LUXORA. Explore curated collections of totes, shoulder bags, clutches and statement pieces with delivery across Nigeria.',
      },
      { property: 'og:title', content: 'LUXORA | Elevate Your Style' },
      {
        property: 'og:description',
        content:
          'Curated premium handbags for the modern Nigerian woman. Shop the LUXORA edit.',
      },
    ],
  }),
  loader: async ({ context }) => {
    await context.queryClient.prefetchInfiniteQuery(
      collectionsFeedQueryOptions(3),
    )
  },
  pendingComponent: HomePageSkeleton,
  component: HomePage,
})
