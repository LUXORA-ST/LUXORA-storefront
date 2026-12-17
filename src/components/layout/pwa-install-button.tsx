import { Download } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { usePwaInstall } from '#/hooks/use-pwa-install'

export function PwaInstallButton() {
  const { canInstall, promptInstall } = usePwaInstall()

  if (!canInstall) return null

  return (
    <Button
      size="sm"
      variant="outline"
      className="gap-2 bg-primary! text-white hover:text-accent-soft!"
      onClick={() => void promptInstall()}
    >
      <Download aria-hidden="true" className="size-4" />
      <span>Install app</span>
    </Button>
  )
}
