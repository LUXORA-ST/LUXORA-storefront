import { ZoomIn } from 'lucide-react'
import { ProductImage } from '#/components/products/product-image'
import type { ProductImage as ProductImageType } from '#/types/product'

interface ProductGalleryMainProps {
  image: ProductImageType
  productName: string
  onOpen: () => void
}

export function ProductGalleryMain({
  image,
  productName,
  onOpen,
}: ProductGalleryMainProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View a larger image of ${productName}`}
      className="group relative block w-full overflow-hidden rounded-2xl border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <ProductImage
        src={image.url}
        alt={image.alt}
        className="aspect-square rounded-2xl sm:aspect-[4/5] lg:aspect-square"
        imageClassName="p-8 sm:p-14"
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full border border-border bg-surface/95 text-ink shadow-soft backdrop-blur transition-colors group-hover:border-primary group-hover:text-primary">
        <ZoomIn aria-hidden="true" className="size-4" />
      </span>
    </button>
  )
}
