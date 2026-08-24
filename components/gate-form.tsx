'use client'

import { useActionState } from 'react'
import { login } from '@/app/actions'
import { Bow } from '@/components/bow'

export function GateForm() {
  const [state, formAction, pending] = useActionState(login, null)

  return (
    <form action={formAction} className="flex flex-col items-center gap-5">
      <label htmlFor="passcode" className="sr-only">
        Passcode
      </label>
      <input
        id="passcode"
        name="passcode"
        type="password"
        inputMode="numeric"
        autoComplete="off"
        placeholder="· · · ·"
        className="w-52 rounded-full border border-border bg-card px-6 py-3 text-center text-2xl tracking-[0.4em] text-foreground shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
      />

      {state?.error ? (
        <p className="text-sm italic text-destructive">{state.error}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 font-serif text-lg italic text-primary-foreground shadow-md transition hover:brightness-105 disabled:opacity-60"
      >
        <Bow className="h-4 w-6 text-primary-foreground" />
        {pending ? 'UNLOCKING…' : 'LOCKED'}
      </button>
    </form>
  )
}
