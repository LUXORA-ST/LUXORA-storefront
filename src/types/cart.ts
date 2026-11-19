export interface CartItem {
  productId: string
  name: string
  imageUrl: string
  salePrice: number
  originalPrice: number
  quantity: number
  isAvailable: boolean
}

export interface CartSummary {
  uniqueCount: number
  totalQuantity: number
  totalAmount: number
  unavailableCount: number
}

export interface ProductSnapshot {
  productId: string
  name: string
  imageUrl: string
  salePrice: number
  originalPrice: number
  isAvailable: boolean
}
