import { useEffect } from 'react'
import { registerSW } from 'virtual:pwa-register'

export function PwaRegistrar() {
  useEffect(() => {
    if (!import.meta.env.PROD) return
    registerSW({ immediate: true })
  }, [])

  return null
}
