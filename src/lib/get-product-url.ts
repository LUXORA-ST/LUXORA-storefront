export function getProductPath(productId: string): string {
  return `/products/${encodeURIComponent(productId)}`
}

export function getAbsoluteProductUrl(productId: string): string {
  const path = getProductPath(productId)
  if (typeof window === 'undefined') return path
  return new URL(path, window.location.origin).toString()
}

export function getAbsoluteImageUrl(imageUrl: string): string {
  if (/^https?:\/\//i.test(imageUrl)) return imageUrl
  if (typeof window === 'undefined') return imageUrl
  return new URL(imageUrl, window.location.origin).toString()
}
