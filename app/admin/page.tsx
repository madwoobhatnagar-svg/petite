import { redirect } from 'next/navigation'
import { getRole } from '@/lib/session'
import { getProducts, getOrders } from '@/app/actions'
import { BoutiqueHeader } from '@/components/boutique-header'
import { AddProductForm } from '@/components/admin/add-product-form'
import { ProductManager } from '@/components/admin/product-manager'
import { OrdersList } from '@/components/admin/orders-list'

export default async function AdminPage() {
  const role = await getRole()
  if (role !== 'admin') redirect('/enter')

  const [products, orders] = await Promise.all([getProducts(), getOrders()])
  const newCount = orders.filter((o) => o.status === 'new').length

  return (
    <div className="min-h-screen">
      <BoutiqueHeader role={role} tagline="shopkeeper" />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <h1 className="font-serif text-3xl italic text-foreground">your little counter</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {products.length} treasure{products.length === 1 ? '' : 's'} on display ·{' '}
            {orders.length} order{orders.length === 1 ? '' : 's'}
            {newCount > 0 ? ` · ${newCount} waiting for you` : ''}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <AddProductForm />
            <section>
              <h2 className="mb-3 font-serif text-xl italic text-foreground">on the shelves</h2>
              <ProductManager products={products} />
            </section>
          </div>

          <section>
            <h2 className="mb-3 font-serif text-xl italic text-foreground">who&apos;s knocking</h2>
            <OrdersList orders={orders} />
          </section>
        </div>
      </main>
    </div>
  )
}
