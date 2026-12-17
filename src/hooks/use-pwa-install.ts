import { useCallback, useEffect, useState } from 'react'
import type { BeforeInstallPromptEvent } from '#/types/pwa'

const PROMPT_AVAILABLE_EVENT = 'luxora:pwa-prompt-available'
const INSTALLED_EVENT = 'luxora:pwa-installed'

let deferredPromptEvent: BeforeInstallPromptEvent | null = null

function getIsStandalone(): boolean {
  if (typeof window === 'undefined') return false
  const navigatorWithStandalone = window.navigator as Navigator & {
    standalone?: boolean
  }
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    navigatorWithStandalone.standalone === true
  )
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferredPromptEvent = event as BeforeInstallPromptEvent
    window.dispatchEvent(new Event(PROMPT_AVAILABLE_EVENT))
  })
  window.addEventListener('appinstalled', () => {
    deferredPromptEvent = null
    window.dispatchEvent(new Event(INSTALLED_EVENT))
  })
}

export function usePwaInstall() {
  const [promptEvent, setPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(() => deferredPromptEvent)
  const [isStandalone, setIsStandalone] = useState(getIsStandalone)

  useEffect(() => {
    function syncPrompt() {
      setPromptEvent(deferredPromptEvent)
    }

    window.addEventListener(PROMPT_AVAILABLE_EVENT, syncPrompt)
    window.addEventListener(INSTALLED_EVENT, syncPrompt)

    const mediaQuery = window.matchMedia('(display-mode: standalone)')
    function handleDisplayModeChange() {
      setIsStandalone(getIsStandalone())
    }

    mediaQuery.addEventListener('change', handleDisplayModeChange)

    return () => {
      window.removeEventListener(PROMPT_AVAILABLE_EVENT, syncPrompt)
      window.removeEventListener(INSTALLED_EVENT, syncPrompt)
      mediaQuery.removeEventListener('change', handleDisplayModeChange)
    }
  }, [])

  const promptInstall = useCallback(async () => {
    if (!promptEvent) return false

    await promptEvent.prompt()
    const choice = await promptEvent.userChoice
    deferredPromptEvent = null
    setPromptEvent(null)
    return choice.outcome === 'accepted'
  }, [promptEvent])

  return {
    canPrompt: Boolean(promptEvent),
    isStandalone,
    promptInstall,
  }
}
