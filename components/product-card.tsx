'use client'

import { useActionState, useState } from 'react'
import Image from 'next/image'
import { placeOrder } from '@/app/actions'
import type { Product } from '@/lib/db/schema'
import { Bow } from '@/components/bow'

function formatPrice(price: string) {
  const n = Number(price)
  if (!n || Number.isNaN(n)) return 'a gift'
  return `$${n.toFixed(2)}`
}

export function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(placeOrder, null)

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm transition hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl || '/placeholder.svg'}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : null}
        {product.soldOut ? (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/40">
            <span className="rotate-[-8deg] rounded-full bg-card px-5 py-2 font-serif text-lg italic text-foreground shadow">
              spoken for
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-xl italic text-foreground">{product.name}</h3>
          <span className="shrink-0 font-serif text-lg text-primary">
            {formatPrice(product.price)}
          </span>
        </div>
        {product.description ? (
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        ) : null}

        {!product.soldOut && (
          <div className="mt-auto pt-2">
            {!open ? (
              <button
                onClick={() => setOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-serif italic text-primary-foreground transition hover:brightness-105"
              >
                <Bow className="h-3.5 w-5 text-primary-foreground" />
                i want this one
              </button>
            ) : state?.success ? null : (
              <form action={formAction} className="flex flex-col gap-3">
                <input type="hidden" name="productId" value={product.id} />
                <input
                  name="customerName"
                  required
                  placeholder="your name, love"
                  className="rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
                />
                <textarea
                  name="note"
                  rows={2}
                  placeholder="a little note (size, color, sweet nothings…)"
                  className="resize-none rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
                />
                {state?.error ? (
                  <p className="text-xs italic text-destructive">{state.error}</p>
                ) : null}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={pending}
                    className="flex-1 rounded-full bg-primary px-4 py-2.5 font-serif italic text-primary-foreground transition hover:brightness-105 disabled:opacity-60"
                  >
                    {pending ? 'sending…' : 'place my order'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-border px-4 py-2.5 text-sm text-muted-foreground transition hover:bg-secondary"
                  >
                    later
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
