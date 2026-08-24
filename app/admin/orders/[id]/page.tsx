import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getRole } from '@/lib/session'
import { getOrder, getMessages } from '@/app/actions'
import { BoutiqueHeader } from '@/components/boutique-header'
import { ReplyThread } from '@/components/reply-thread'
import { OrderStatusControls } from '@/components/admin/order-status-controls'

export default async function AdminOrderPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const role = await getRole()
  if (role !== 'admin') redirect('/enter')

  const { id } = await params
  const orderId = Number(id)
  if (!orderId) notFound()

  const order = await getOrder(orderId)
  if (!order) notFound()

  const messages = await getMessages(orderId)

  return (
    <div className="min-h-screen">
      <BoutiqueHeader role={role} tagline="shopkeeper" />

      <main className="mx-auto max-w-2xl px-6 py-10">
        <Link
          href="/admin"
          className="mb-6 inline-block text-sm italic text-muted-foreground transition hover:text-foreground"
        >
          ← back to the counter
        </Link>

        <section className="mb-6 rounded-[2rem] border border-border bg-card p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="font-serif text-2xl italic text-foreground">
                {order.productName}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                from <span className="text-foreground">{order.customerName}</span>
              </p>
            </div>
            <OrderStatusControls orderId={order.id} status={order.status} />
          </div>
          {order.note ? (
            <p className="mt-4 rounded-2xl bg-secondary/50 px-4 py-3 text-sm italic text-secondary-foreground">
              &ldquo;{order.note}&rdquo;
            </p>
          ) : null}
        </section>

        <section className="rounded-[2rem] border border-border bg-card p-6">
          <h2 className="mb-4 font-serif text-lg italic text-foreground">
            reply to {order.customerName}
          </h2>
          <ReplyThread orderId={orderId} messages={messages} viewer={role} />
        </section>
      </main>
    </div>
  )
}
