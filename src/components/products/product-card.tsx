import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { ProductImage } from '#/components/products/product-image'
import { Badge } from '#/components/ui/badge'
import { Price } from '#/components/ui/price'
import type { Product } from '#/types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const isOnSale = product.originalPrice > product.salePrice

  return (
    <article className="group">
      <Link
        to="/products/$productId"
        params={{ productId: product.id }}
        className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-soft"
        aria-label={`View ${product.name}`}
      >
        <div className="relative">
          <ProductImage
            src={product.images[0]?.url ?? ''}
            alt={product.images[0]?.alt ?? product.name}
            className="aspect-[4/5] rounded-none"
            imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {!product.isAvailable ? (
              <Badge tone="muted">Sold out</Badge>
            ) : isOnSale ? (
              <Badge tone="sale">Sale</Badge>
            ) : null}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 font-sans text-sm font-semibold leading-5 text-ink">
              {product.name}
            </h3>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-ink-faint transition-colors group-hover:text-primary"
            />
          </div>
          <Price
            salePrice={product.salePrice}
            originalPrice={product.originalPrice}
            size="sm"
            className="mt-auto"
          />
        </div>
      </Link>
    </article>
  )
}
