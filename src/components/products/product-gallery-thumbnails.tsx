import { ProductImage } from '#/components/products/product-image'
import { cn } from '#/lib/cn'
import type { ProductImage as ProductImageType } from '#/types/product'

interface ProductGalleryThumbnailsProps {
  images: ProductImageType[]
  activeIndex: number
  onChange: (index: number) => void
}

export function ProductGalleryThumbnails({
  images,
  activeIndex,
  onChange,
}: ProductGalleryThumbnailsProps) {
  if (images.length < 2) return null

  return (
    <div
      className="grid grid-cols-3 gap-3"
      role="group"
      aria-label="Product image thumbnails"
    >
      {images.slice(0, 3).map((image, index) => {
        const isActive = index === activeIndex
        return (
          <button
            key={image.id}
            type="button"
            onClick={() => onChange(index)}
            aria-label={`Show image ${index + 1} of ${images.length}`}
            aria-pressed={isActive}
            className={cn(
              'overflow-hidden rounded-xl border bg-surface p-1 transition-colors',
              isActive
                ? 'border-primary'
                : 'border-border hover:border-border-strong',
            )}
          >
            <ProductImage
              src={image.url}
              alt={image.alt}
              className="aspect-square rounded-lg"
              imageClassName="p-2"
              sizes="20vw"
            />
          </button>
        )
      })}
    </div>
  )
}
