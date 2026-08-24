import { redirect } from 'next/navigation'
import { getRole } from '@/lib/session'
import { getProducts } from '@/app/actions'
import { BoutiqueHeader } from '@/components/boutique-header'
import { ProductCard } from '@/components/product-card'
import { Bow } from '@/components/bow'

export default async function StorefrontPage() {
  const role = await getRole()
  if (!role) redirect('/enter')

  const products = await getProducts()

  return (
    <div className="min-h-screen">
      <BoutiqueHeader role={role} tagline="a private little shop" />

      <main className="mx-auto max-w-5xl px-6 py-12">
        <section className="mb-12 flex flex-col items-center gap-4 text-center">
          <Bow className="h-14 w-20" />
          <h1 className="text-balance font-serif text-4xl italic text-foreground md:text-5xl">
            welcome
          </h1>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            Every little thing here is chosen and photographed by me, just for
            you. See something you adore? Leave your name and a note, and it will
            come straight to me.
          </p>
        </section>

        {products.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-border bg-card/60 px-6 py-20 text-center">
            <p className="font-serif text-xl italic text-muted-foreground">
              the shelves are still being dressed…
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              come back soon for something pretty.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-border py-8 text-center">
        <p className="font-serif text-sm italic text-muted-foreground">
          made with ribbons &amp; love · shhh, it&apos;s a secret
        </p>
      </footer>
    </div>
  )
}
