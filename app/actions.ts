'use server'

import { db } from '@/lib/db'
import { products, orders, messages } from '@/lib/db/schema'
import { and, desc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getRole, roleForPasscode, setRole, clearRole } from '@/lib/session'

async function requireAdmin() {
  const role = await getRole()
  if (role !== 'admin') throw new Error('Only the owner can do that')
}

// ---- Gate ----
export async function login(_prev: unknown, formData: FormData) {
  const passcode = String(formData.get('passcode') ?? '')
  const role = roleForPasscode(passcode)
  if (!role) {
    return { error: 'That passcode does not open this door, darling.' }
  }
  await setRole(role)
  redirect(role === 'admin' ? '/admin' : '/')
}

export async function logout() {
  await clearRole()
  redirect('/enter')
}

// ---- Products ----
export async function getProducts() {
  return db.select().from(products).orderBy(desc(products.createdAt))
}

export async function addProduct(_prev: unknown, formData: FormData) {
  await requireAdmin()
  const name = String(formData.get('name') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()
  const price = String(formData.get('price') ?? '0').trim()
  const imageUrl = String(formData.get('imageUrl') ?? '').trim()

  if (!name) return { error: 'Give your little treasure a name.' }
  if (!imageUrl) return { error: 'Please add a photo first.' }

  await db.insert(products).values({
    name,
    description,
    price: price || '0',
    imageUrl,
  })
  revalidatePath('/admin')
  revalidatePath('/')
  return { success: true }
}

export async function toggleSoldOut(id: number, soldOut: boolean) {
  await requireAdmin()
  await db.update(products).set({ soldOut }).where(eq(products.id, id))
  revalidatePath('/admin')
  revalidatePath('/')
}

export async function deleteProduct(id: number) {
  await requireAdmin()
  await db.delete(products).where(eq(products.id, id))
  revalidatePath('/admin')
  revalidatePath('/')
}

// ---- Orders ----
export async function placeOrder(_prev: unknown, formData: FormData) {
  const productId = Number(formData.get('productId'))
  const customerName = String(formData.get('customerName') ?? '').trim()
  const note = String(formData.get('note') ?? '').trim()

  if (!productId) return { error: 'Something went wrong picking that item.' }
  if (!customerName) return { error: 'Please leave your name so I know who you are.' }

  const [product] = await db.select().from(products).where(eq(products.id, productId))
  if (!product) return { error: 'That item is no longer available.' }
  if (product.soldOut) return { error: 'Oh no, that one is already spoken for.' }

  const [order] = await db
    .insert(orders)
    .values({
      productId,
      productName: product.name,
      customerName,
      note,
    })
    .returning()

  if (note) {
    await db.insert(messages).values({
      orderId: order.id,
      sender: 'customer',
      body: note,
    })
  }

  revalidatePath('/admin')
  redirect(`/order/${order.id}`)
}

export async function getOrders() {
  await requireAdmin()
  return db.select().from(orders).orderBy(desc(orders.createdAt))
}

export async function getOrder(id: number) {
  const [order] = await db.select().from(orders).where(eq(orders.id, id))
  return order ?? null
}

export async function getMessages(orderId: number) {
  return db
    .select()
    .from(messages)
    .where(eq(messages.orderId, orderId))
    .orderBy(messages.createdAt)
}

export async function setOrderStatus(id: number, status: string) {
  await requireAdmin()
  await db.update(orders).set({ status }).where(eq(orders.id, id))
  revalidatePath('/admin')
}

// ---- Messages / reply thread ----
export async function sendMessage(_prev: unknown, formData: FormData) {
  const orderId = Number(formData.get('orderId'))
  const body = String(formData.get('body') ?? '').trim()
  const role = await getRole()

  if (!orderId || !body) return { error: 'Write something first.' }
  if (role !== 'admin' && role !== 'customer') return { error: 'Please enter a passcode.' }

  const sender = role === 'admin' ? 'admin' : 'customer'

  await db.insert(messages).values({ orderId, sender, body })

  revalidatePath(`/order/${orderId}`)
  revalidatePath(`/admin/orders/${orderId}`)
  return { success: true }
}
