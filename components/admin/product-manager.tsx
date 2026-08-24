'use client'

import { useTransition } from 'react'
import Image from 'next/image'
import { toggleSoldOut, deleteProduct } from '@/app/actions'
import type { Product } from '@/lib/db/schema'

export function ProductManager({ products }: { products: Product[] }) {
  const [pending, startTransition] = useTransition()

  if (products.length === 0) {
    return (
      <p className="rounded-2xl bg-secondary/50 px-4 py-8 text-center text-sm italic text-muted-foreground">
        nothing on the shelves yet.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {products.map((p) => (
        <li
          key={p.id}
          className="flex items-center gap-4 rounded-2xl border border-border bg-card p-3"
        >
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
            {p.imageUrl ? (
              <Image src={p.imageUrl || '/placeholder.svg'} alt={p.name} fill className="object-cover" />
            ) : null}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-lg italic text-foreground">{p.name}</p>
            <p className="text-sm text-muted-foreground">
              ${Number(p.price).toFixed(2)}
              {p.soldOut ? ' · spoken for' : ''}
            </p>
          </div>
          <button
            onClick={() => startTransition(() => toggleSoldOut(p.id, !p.soldOut))}
            disabled={pending}
            className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition hover:bg-secondary disabled:opacity-50"
          >
            {p.soldOut ? 'mark available' : 'mark sold'}
          </button>
          <button
            onClick={() => startTransition(() => deleteProduct(p.id))}
            disabled={pending}
            className="rounded-full px-3 py-1.5 text-xs text-destructive transition hover:bg-destructive/10 disabled:opacity-50"
          >
            remove
          </button>
        </li>
      ))}
    </ul>
  )
}
