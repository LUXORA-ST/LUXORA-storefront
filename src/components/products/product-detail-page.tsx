import { Link, useParams } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import { DeliveryCard } from '#/components/products/delivery-card'
import { ProductDetailInfo } from '#/components/products/product-detail-info'
import { ProductGallery } from '#/components/products/product-gallery'
import { Container } from '#/components/ui/container'
import { useProductQuery } from '#/hooks/use-product-query'

export function ProductDetailPage() {
  const { productId } = useParams({ from: '/products/$productId' })
  const productQuery = useProductQuery(productId)
  const product = productQuery.data

  return (
    <Container className="py-8 sm:py-12">
      <nav
        aria-label="Breadcrumb"
        className="mb-7 flex items-center gap-1.5 text-xs text-ink-muted"
      >
        <Link to="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight aria-hidden="true" className="size-3.5 text-ink-faint" />
        <span className="truncate text-ink" aria-current="page">
          {product.name}
        </span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ProductGallery
          key={product.id}
          images={product.images.slice(0, 3)}
          productName={product.name}
        />

        <div className="space-y-7">
          <ProductDetailInfo product={product} />
          <DeliveryCard />
        </div>
      </div>
    </Container>
  )
}
