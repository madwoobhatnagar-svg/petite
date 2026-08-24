import Link from 'next/link'
import { logout } from '@/app/actions'
import { Bow } from '@/components/bow'

export function BoutiqueHeader({
  role,
  tagline,
}: {
  role: 'admin' | 'customer'
  tagline?: string
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <Link href={role === 'admin' ? '/admin' : '/'} className="flex items-center gap-3">
          <Bow className="h-7 w-11" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl italic text-foreground">
              la petite boutique
            </span>
            {tagline ? (
              <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                {tagline}
              </span>
            ) : null}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {role === 'admin' ? (
            <Link
              href="/"
              className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition hover:bg-secondary"
            >
              view shop
            </Link>
          ) : null}
          <form action={logout}>
            <button
              type="submit"
              className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition hover:bg-secondary"
            >
              leave
            </button>
          </form>
        </div>
      </div>
    </header>
  )
}
