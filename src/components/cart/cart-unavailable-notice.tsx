import { AlertCircle } from 'lucide-react'

interface CartUnavailableNoticeProps {
  count: number
}

export function CartUnavailableNotice({
  count,
}: CartUnavailableNoticeProps) {
  if (count === 0) return null

  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger"
    >
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p>
        {count} {count === 1 ? 'item is' : 'items are'} no longer available.
        Remove {count === 1 ? 'it' : 'them'} before sending your order.
      </p>
    </div>
  )
}
