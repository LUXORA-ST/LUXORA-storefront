import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Dialog } from '#/components/ui/dialog'
import { usePwaInstallContext } from '#/components/layout/pwa-install-provider'

export function PwaInstallButton() {
  const { canPrompt, isStandalone, promptInstall } = usePwaInstallContext()
  const [isMounted, setIsMounted] = useState(false)
  const [instructionsOpen, setInstructionsOpen] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isStandalone) return null

  async function handleInstall() {
    if (canPrompt) {
      try {
        await promptInstall()
        return
      } catch {
        setInstructionsOpen(true)
        return
      }
    }

    setInstructionsOpen(true)
  }

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        className="gap-2 bg-primary! text-white hover:text-accent-soft!"
        onClick={() => void handleInstall()}
      >
        <Download aria-hidden="true" className="size-4" />
        <span>Install app</span>
      </Button>

      <Dialog
        open={instructionsOpen}
        onOpenChange={setInstructionsOpen}
        title="Install LUXORA"
        description="Add LUXORA to your home screen or desktop for quick access."
      >
        <ol className="space-y-4 text-sm leading-6 text-ink-muted">
          <li>
            <span className="font-semibold text-ink">
              iPhone / iPad (Safari):
            </span>{' '}
            Tap Share, then choose “Add to Home Screen”.
          </li>
          <li>
            <span className="font-semibold text-ink">Android (Chrome):</span>{' '}
            Open the browser menu and choose “Install app” or “Add to Home
            screen”.
          </li>
          <li>
            <span className="font-semibold text-ink">
              Desktop (Chrome / Edge):
            </span>{' '}
            Click the install icon in the address bar, or open the browser menu
            and choose “Install LUXORA”.
          </li>
        </ol>
        <div className="mt-6 flex justify-end">
          <Button size="sm" onClick={() => setInstructionsOpen(false)}>
            Got it
          </Button>
        </div>
      </Dialog>
    </>
  )
}
