'use client'

import { useActionState, useEffect, useRef } from 'react'
import { sendMessage } from '@/app/actions'
import type { Role } from '@/lib/session'
import type { Message as DbMessage } from '@/lib/db/schema'
import { cn } from '@/lib/utils'

export function ReplyThread({
  orderId,
  messages,
  viewer,
}: {
  orderId: number
  messages: DbMessage[]
  viewer: Role
}) {
  const [state, formAction, pending] = useActionState(sendMessage, null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.success) formRef.current?.reset()
  }, [state])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        {messages.length === 0 ? (
          <p className="rounded-2xl bg-secondary/60 px-4 py-6 text-center text-sm italic text-muted-foreground">
            no words yet — say something sweet.
          </p>
        ) : (
          messages.map((m) => {
            const mine = m.sender === viewer
            return (
              <div
                key={m.id}
                className={cn('flex flex-col', mine ? 'items-end' : 'items-start')}
              >
                <div
                  className={cn(
                    'max-w-[80%] rounded-3xl px-4 py-2.5 text-sm leading-relaxed shadow-sm',
                    mine
                      ? 'rounded-br-md bg-primary text-primary-foreground'
                      : 'rounded-bl-md bg-secondary text-secondary-foreground',
                  )}
                >
                  {m.body}
                </div>
                <span className="mt-1 px-2 text-[11px] italic text-muted-foreground">
                  {m.sender === 'admin' ? 'the shopkeeper' : 'you'}
                </span>
              </div>
            )
          })
        )}
      </div>

      <form ref={formRef} action={formAction} className="flex items-end gap-2">
        <input type="hidden" name="orderId" value={orderId} />
        <textarea
          name="body"
          rows={1}
          required
          placeholder="write a reply…"
          className="min-h-[46px] flex-1 resize-none rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-primary px-6 py-3 font-serif italic text-primary-foreground transition hover:brightness-105 disabled:opacity-60"
        >
          {pending ? '…' : 'send'}
        </button>
      </form>
      {state?.error ? (
        <p className="text-xs italic text-destructive">{state.error}</p>
      ) : null}
    </div>
  )
}
