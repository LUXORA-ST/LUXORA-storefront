export function mockDelay(duration = 180): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, duration))
}
