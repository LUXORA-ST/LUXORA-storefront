import { createFileRoute, notFound } from '@tanstack/react-router'
import { RouteNotFound } from '#/components/errors/route-not-found'
import { ProductDetailPage } from '#/components/products/product-detail-page'
import { ProductDetailSkeleton } from '#/components/products/product-detail-skeleton'
import { productQueryOptions } from '#/hooks/queries/products-queries'
import { ApiError } from '#/services/api-error'

export const Route = createFileRoute('/products/$productId')({
  loader: async ({ context, params }) => {
    try {
      const product = await context.queryClient.fetchQuery(
        productQueryOptions(params.productId),
      )
      return { product }
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        throw notFound()
      }
      throw error
    }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const { product } = loaderData
    const image = product.images[0]?.url

    return {
      meta: [
        { title: `${product.name} | LUXORA` },
        { name: 'description', content: product.description },
        { property: 'og:title', content: `${product.name} | LUXORA` },
        { property: 'og:description', content: product.description },
        { property: 'og:type', content: 'product' },
        ...(image ? [{ property: 'og:image', content: image }] : []),
      ],
    }
  },
  pendingComponent: ProductDetailSkeleton,
  notFoundComponent: RouteNotFound,
  component: ProductDetailPage,
})
