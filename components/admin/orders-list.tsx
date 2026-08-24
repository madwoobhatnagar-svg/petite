import Link from 'next/link'
import type { Order } from '@/lib/db/schema'

function timeAgo(date: Date) {
  const d = new Date(date)
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

const statusStyles: Record<string, string> = {
  new: 'bg-primary/15 text-primary',
  replied: 'bg-accent text-accent-foreground',
  done: 'bg-secondary text-secondary-foreground',
}

export function OrdersList({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return (
      <p className="rounded-2xl bg-secondary/50 px-4 py-8 text-center text-sm italic text-muted-foreground">
        no orders yet — the shop is quiet for now.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {orders.map((o) => (
        <li key={o.id}>
          <Link
            href={`/admin/orders/${o.id}`}
            className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 transition hover:border-primary hover:shadow-sm"
          >
            <div className="min-w-0">
              <p className="truncate font-serif text-lg italic text-foreground">
                {o.productName}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                from <span className="text-foreground">{o.customerName}</span>
                {o.note ? ` · "${o.note}"` : ''}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{timeAgo(o.createdAt)}</p>
            </div>
            <span
              className={`shrink-0 rounded-full px-3 py-1 text-xs italic ${statusStyles[o.status] ?? statusStyles.new}`}
            >
              {o.status}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
