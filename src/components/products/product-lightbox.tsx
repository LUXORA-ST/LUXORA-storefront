import { ProductImage } from '#/components/products/product-image'
import { Dialog } from '#/components/ui/dialog'
import type { ProductImage as ProductImageType } from '#/types/product'

interface ProductLightboxProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  image: ProductImageType
  productName: string
}

export function ProductLightbox({
  open,
  onOpenChange,
  image,
  productName,
}: ProductLightboxProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={`${productName} image`}
      hideTitle
      className="max-w-3xl bg-background scrollbar-none"
    >
      <ProductImage
        src={image.url}
        alt={image.alt}
        className="aspect-square rounded-xl"
        imageClassName="p-4 sm:p-10"
        priority
        sizes="90vw"
      />
      <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-ink-faint">
        {productName}
      </p>
    </Dialog>
  )
}
