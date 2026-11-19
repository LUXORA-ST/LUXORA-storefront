import { useEffect, useRef } from 'react'

interface UseIntersectionSentinelParams {
  onIntersect: () => void
  enabled: boolean
  rootMargin?: string
}

export function useIntersectionSentinel({
  onIntersect,
  enabled,
  rootMargin = '240px',
}: UseIntersectionSentinelParams) {
  const nodeRef = useRef<HTMLDivElement | null>(null)
  const callbackRef = useRef(onIntersect)
  callbackRef.current = onIntersect

  useEffect(() => {
    const node = nodeRef.current
    if (!node || !enabled || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          callbackRef.current()
        }
      },
      { rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [enabled, rootMargin])

  return nodeRef
}
