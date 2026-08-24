'use client'

import { useTransition } from 'react'
import { setOrderStatus } from '@/app/actions'
import { cn } from '@/lib/utils'

const OPTIONS = ['new', 'replied', 'done'] as const

export function OrderStatusControls({
  orderId,
  status,
}: {
  orderId: number
  status: string
}) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="flex shrink-0 gap-1 rounded-full border border-border bg-background p-1">
      {OPTIONS.map((opt) => (
        <button
          key={opt}
          onClick={() => startTransition(() => setOrderStatus(orderId, opt))}
          disabled={pending}
          className={cn(
            'rounded-full px-3 py-1 text-xs italic transition disabled:opacity-50',
            status === opt
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-secondary',
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
