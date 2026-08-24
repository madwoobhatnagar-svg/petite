import { redirect } from 'next/navigation'
import { getRole } from '@/lib/session'
import { GateForm } from '@/components/gate-form'
import { Bow } from '@/components/bow'

export default async function EnterPage() {
  const role = await getRole()
  if (role === 'admin') redirect('/admin')
  if (role === 'customer') redirect('/')

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, oklch(0.93 0.05 350) 0, transparent 40%), radial-gradient(circle at 80% 30%, oklch(0.92 0.05 20) 0, transparent 40%), radial-gradient(circle at 50% 90%, oklch(0.94 0.04 350) 0, transparent 45%)',
        }}
      />

      <section className="relative flex w-full max-w-md flex-col items-center gap-8 rounded-[2.5rem] border border-border bg-card/80 px-8 py-14 text-center shadow-xl backdrop-blur-sm">
        <Bow className="h-16 w-24 drop-shadow-sm" />

        <div className="space-y-2">
          <p className="font-serif text-sm uppercase tracking-[0.35em] text-muted-foreground">
            invite only
          </p>
          <h1 className="text-balance font-serif text-4xl italic text-foreground">
            la petite boutique
          </h1>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            A tiny, private little shop. Whisper the passcode to peek inside,
            sweet thing.
          </p>
        </div>

        <GateForm />

        <p className="text-xs italic text-muted-foreground">
          no passcode? then it simply isn&apos;t for you… yet.
        </p>
      </section>
    </main>
  )
}
