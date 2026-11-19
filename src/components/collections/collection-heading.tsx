import { Container } from '#/components/ui/container'
import { getContrastTextColor } from '#/lib/get-contrast-text-color'
import type { Collection } from '#/types/collection'

interface CollectionHeadingProps {
  collection: Collection
}

export function CollectionHeading({ collection }: CollectionHeadingProps) {
  const textColor = getContrastTextColor(collection.backgroundColor)

  return (
    <Container>
      <div
        style={{
          backgroundColor: collection.backgroundColor,
          color: textColor,
        }}
        className="px-5 py-1 rounded-t-xl"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {/* <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] opacity-75">
              Curated collection
            </p> */}
            <h2 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
              {collection.title}
            </h2>
            {collection.description ? (
              <p className="mb-2 max-w-xl text-sm leading-6 opacity-80">
                {collection.description}
              </p>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className="hidden h-px w-24 mb-4 shrink-0 bg-current opacity-40 sm:block"
          />
        </div>
      </div>
    </Container>
  )
}
