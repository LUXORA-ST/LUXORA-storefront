import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '#/lib/cn'

interface ProductImageProps {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  priority?: boolean
  sizes?: string
}

export function ProductImage({
  src,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw',
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const hasFailed = failedSrc === src

  return (
    <div
      className={cn(
        'product-media relative overflow-hidden rounded-lg',
        className,
      )}
    >
      {hasFailed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-faint">
          <ImageOff aria-hidden="true" className="size-6" />
          <span className="text-[0.65rem] uppercase tracking-[0.16em]">
            Image unavailable
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailedSrc(src)}
          className={cn(
            'absolute inset-0 size-full object-contain p-5',
            imageClassName,
          )}
        />
      )}
    </div>
  )
}
