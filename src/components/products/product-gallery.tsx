import { useState } from 'react'
import { ProductGalleryMain } from '#/components/products/product-gallery-main'
import { ProductGalleryThumbnails } from '#/components/products/product-gallery-thumbnails'
import { ProductLightbox } from '#/components/products/product-lightbox'
import type { ProductImage } from '#/types/product'

interface ProductGalleryProps {
  images: ProductImage[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const activeImage = images[activeIndex] ?? images[0]

  return (
    <div className="space-y-4">
      <ProductGalleryMain
        image={activeImage}
        productName={productName}
        onOpen={() => setLightboxOpen(true)}
      />
      <ProductGalleryThumbnails
        images={images}
        activeIndex={activeIndex}
        onChange={setActiveIndex}
      />
      <ProductLightbox
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
        image={activeImage}
        productName={productName}
      />
    </div>
  )
}
