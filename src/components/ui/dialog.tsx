import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Dialog as RadixDialog } from 'radix-ui'
import { cn } from '#/lib/cn'

interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: ReactNode
  variant?: 'modal' | 'sheet'
  hideTitle?: boolean
  className?: string
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  variant = 'modal',
  hideTitle = false,
  className,
}: DialogProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px]" />
        <RadixDialog.Content
          className={cn(
            'fixed z-50 bg-surface shadow-float focus:outline-none',
            variant === 'sheet'
              ? 'inset-y-0 right-0 flex h-full w-[88vw] max-w-sm flex-col overflow-y-auto rounded-l-2xl p-6'
              : 'left-1/2 top-1/2 max-h-[90vh] w-[calc(100vw-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl p-6',
            className,
          )}
        >
          <div
            className={cn(
              'flex items-start gap-4',
              variant === 'sheet' ? 'mb-8' : 'mb-4',
            )}
          >
            <div className="min-w-0 flex-1">
              <RadixDialog.Title
                className={cn(
                  hideTitle
                    ? 'sr-only'
                    : 'font-display text-2xl leading-tight text-ink',
                )}
              >
                {title}
              </RadixDialog.Title>
              {description ? (
                <RadixDialog.Description className="mt-2 text-sm leading-6 text-ink-muted">
                  {description}
                </RadixDialog.Description>
              ) : null}
            </div>
            <RadixDialog.Close asChild>
              <button
                type="button"
                aria-label="Close dialog"
                className="flex size-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-background-deep"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </RadixDialog.Close>
          </div>
          {children}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}
