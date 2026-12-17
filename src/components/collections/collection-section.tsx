import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, PackageOpen } from 'lucide-react'
import { CollectionHeading } from '#/components/collections/collection-heading'
import { ProductCard } from '#/components/products/product-card'
import { ProductCardSkeleton } from '#/components/products/product-card-skeleton'
import { Container } from '#/components/ui/container'
import { EmptyState } from '#/components/ui/empty-state'
import { ErrorState } from '#/components/ui/error-state'
import { useCollectionProductsQuery } from '#/hooks/use-collection-products-query'
import { getErrorMessage } from '#/lib/get-error-message'
import type { CollectionFeedItem } from '#/types/collection'

interface CollectionSectionProps {
  item: CollectionFeedItem
}

const railItemClassName =
  'w-[72vw] max-w-[260px] shrink-0 snap-start sm:w-[260px] sm:max-w-none'

export function CollectionSection({ item }: CollectionSectionProps) {
  const productsQuery = useCollectionProductsQuery({
    collectionId: item.collection.id,
    initialPage: item.products,
  })
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchNextPageError,
    isFetchingNextPage,
  } = productsQuery
  const products = data.pages.flatMap((page) => page.items)

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const shouldScrollAfterFetchRef = useRef(false)
  const previousProductCountRef = useRef(products.length)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollControls = useCallback(() => {
    const element = scrollRef.current
    if (!element) return
    setCanScrollLeft(element.scrollLeft > 1)
    setCanScrollRight(
      element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
    )
  }, [])

  const loadNextPage = useCallback(() => {
    if (!hasNextPage || isFetchingNextPage) return
    void fetchNextPage()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

  useEffect(() => {
    updateScrollControls()
    const element = scrollRef.current
    if (!element || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(updateScrollControls)
    observer.observe(element)
    return () => observer.disconnect()
  }, [products.length, updateScrollControls])

  useEffect(() => {
    const previousCount = previousProductCountRef.current
    previousProductCountRef.current = products.length
    if (products.length <= previousCount) return
    if (!shouldScrollAfterFetchRef.current) return

    shouldScrollAfterFetchRef.current = false
    const frame = window.requestAnimationFrame(() => {
      const element = scrollRef.current
      if (!element) return
      element.scrollBy({ left: element.clientWidth * 0.9, behavior: 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [products.length])

  useEffect(() => {
    if (isFetchNextPageError) {
      shouldScrollAfterFetchRef.current = false
    }
  }, [isFetchNextPageError])

  const handleScroll = () => {
    updateScrollControls()
    const element = scrollRef.current
    if (!element) return
    if (element.scrollLeft + element.clientWidth >= element.scrollWidth - 64) {
      loadNextPage()
    }
  }

  const handleScrollByDirection = (direction: -1 | 1) => {
    const element = scrollRef.current
    if (!element) return
    const isAtRightEdge =
      element.scrollLeft + element.clientWidth >= element.scrollWidth - 1

    if (direction === 1 && isAtRightEdge && hasNextPage) {
      if (isFetchingNextPage) return
      shouldScrollAfterFetchRef.current = true
      void fetchNextPage()
      return
    }

    element.scrollBy({
      left: direction * element.clientWidth * 0.9,
      behavior: 'smooth',
    })
  }

  const showLeftArrow = canScrollLeft
  const showRightArrow = canScrollRight || (hasNextPage && products.length > 0)

  return (
    <section
      aria-labelledby={`collection-${item.collection.id}`}
      className="border-y border-border bg-background"
    >
      <div id={`collection-${item.collection.id}`}>
        <CollectionHeading collection={item.collection} />
      </div>

      <Container className="py-8 sm:py-1">
        {products.length === 0 ? (
          <EmptyState
            icon={PackageOpen}
            title="This collection is being curated"
            description="New pieces will appear here soon. Explore the rest of the LUXORA collection in the meantime."
          />
        ) : (
          <div aria-busy={isFetchingNextPage} className="space-y-6">
            <div className="relative">
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth"
              >
                {products.map((product) => (
                  <div key={product.id} className={railItemClassName}>
                    <ProductCard product={product} />
                  </div>
                ))}

                {isFetchingNextPage
                  ? Array.from({ length: 4 }, (_, index) => (
                      <div
                        key={`skeleton-${index}`}
                        className={railItemClassName}
                      >
                        <ProductCardSkeleton />
                      </div>
                    ))
                  : null}
              </div>

              {showLeftArrow ? (
                <button
                  type="button"
                  aria-label="Scroll to previous products"
                  onClick={() => handleScrollByDirection(-1)}
                  className="absolute left-0 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-soft transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
              ) : null}

              {showRightArrow ? (
                <button
                  type="button"
                  aria-label="Scroll to more products"
                  onClick={() => handleScrollByDirection(1)}
                  className="absolute right-0 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-soft transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              ) : null}
            </div>

            {isFetchNextPageError ? (
              <ErrorState
                title="Could not load more pieces"
                message={getErrorMessage(error)}
                onRetry={() => void fetchNextPage()}
                className="py-8"
              />
            ) : null}
          </div>
        )}
      </Container>
    </section>
  )
}
