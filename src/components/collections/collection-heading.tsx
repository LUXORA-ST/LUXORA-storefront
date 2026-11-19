import { getContrastTextColor } from '#/lib/get-contrast-text-color'
import type { Collection } from '#/types/collection'

interface CollectionHeadingProps {
  collection: Collection
}

export function CollectionHeading({ collection }: CollectionHeadingProps) {
  const textColor = getContrastTextColor(collection.backgroundColor)

  return (
    <div
      style={{
        backgroundColor: collection.backgroundColor,
        color: textColor,
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {/* <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] opacity-75">
              Curated collection
            </p> */}
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              {collection.title}
            </h2>
            {collection.description ? (
              <p className="mt-3 max-w-xl text-sm leading-6 opacity-80">
                {collection.description}
              </p>
            ) : null}
          </div>
          <span
            aria-hidden="true"
            className="hidden h-px w-24 shrink-0 bg-current opacity-40 sm:block"
          />
        </div>
      </div>
    </div>
  )
}
