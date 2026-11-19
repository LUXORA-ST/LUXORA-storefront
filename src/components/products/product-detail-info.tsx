import { Badge } from '#/components/ui/badge'
import { Price } from '#/components/ui/price'
import { AddToCartForm } from '#/components/products/add-to-cart-form'
import type { Product } from '#/types/product'

interface ProductDetailInfoProps {
  product: Product
}

export function ProductDetailInfo({ product }: ProductDetailInfoProps) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={product.isAvailable ? 'success' : 'muted'}>
          {product.isAvailable ? 'Available' : 'Sold out'}
        </Badge>
        {product.originalPrice > product.salePrice ? (
          <Badge tone="sale">Sale</Badge>
        ) : null}
      </div>
      <h1 className="mt-5 font-display text-4xl leading-tight text-ink sm:text-5xl">
        {product.name}
      </h1>
      <Price
        salePrice={product.salePrice}
        originalPrice={product.originalPrice}
        size="lg"
        className="mt-5"
      />
      <p className="mt-6 max-w-xl text-sm leading-7 text-ink-muted sm:text-base">
        {product.description}
      </p>
      <div className="mt-8 border-t border-border pt-7">
        <AddToCartForm product={product} />
      </div>
    </div>
  )
}
