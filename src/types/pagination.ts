export type Cursor = string | null

export interface Page<T> {
  items: T[]
  nextCursor: Cursor
}
