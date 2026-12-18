import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import { usePwaInstall } from '#/hooks/use-pwa-install'

interface PwaInstallContextValue {
  canPrompt: boolean
  isStandalone: boolean
  promptInstall: () => Promise<boolean>
}

const PwaInstallContext = createContext<PwaInstallContextValue | null>(null)

interface PwaInstallProviderProps {
  children: ReactNode
}

export function PwaInstallProvider({ children }: PwaInstallProviderProps) {
  const value = usePwaInstall()

  return (
    <PwaInstallContext.Provider value={value}>
      {children}
    </PwaInstallContext.Provider>
  )
}

export function usePwaInstallContext(): PwaInstallContextValue {
  const context = useContext(PwaInstallContext)
  if (!context) {
    throw new Error(
      'usePwaInstallContext must be used within PwaInstallProvider',
    )
  }
  return context
}
