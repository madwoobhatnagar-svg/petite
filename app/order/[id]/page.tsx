import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getRole } from '@/lib/session'
import { getOrder, getMessages } from '@/app/actions'
import { BoutiqueHeader } from '@/components/boutique-header'
import { ReplyThread } from '@/components/reply-thread'
import { Bow } from '@/components/bow'

export default async function OrderThreadPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const role = await getRole()
  if (!role) redirect('/enter')

  const { id } = await params
  const orderId = Number(id)
  if (!orderId) notFound()

  const order = await getOrder(orderId)
  if (!order) notFound()

  const messages = await getMessages(orderId)

  return (
    <div className="min-h-screen">
      <BoutiqueHeader role={role} tagline="your order" />

      <main className="mx-auto max-w-2xl px-6 py-10">
        <Link
          href="/"
          className="mb-6 inline-block text-sm italic text-muted-foreground transition hover:text-foreground"
        >
          ← back to the shop
        </Link>

        <section className="mb-8 flex flex-col items-center gap-3 rounded-[2rem] border border-border bg-card px-6 py-10 text-center">
          <Bow className="h-12 w-16" />
          <h1 className="font-serif text-2xl italic text-foreground">
            your order is with me
          </h1>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{order.productName}</span>
            {' · '}for {order.customerName}
          </p>
          <p className="max-w-sm text-pretty text-xs leading-relaxed text-muted-foreground">
            I&apos;ll reply here soon. Keep this page bookmarked to see my
            messages and write back — it&apos;s our own little thread.
          </p>
        </section>

        <section className="rounded-[2rem] border border-border bg-card p-6">
          <h2 className="mb-4 font-serif text-lg italic text-foreground">
            our conversation
          </h2>
          <ReplyThread orderId={orderId} messages={messages} viewer={role} />
        </section>
      </main>
    </div>
  )
}
