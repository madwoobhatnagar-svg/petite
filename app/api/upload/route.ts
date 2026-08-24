import { put } from '@vercel/blob'
import { type NextRequest, NextResponse } from 'next/server'
import { getRole } from '@/lib/session'

export async function POST(request: NextRequest) {
  const role = await getRole()
  if (role !== 'admin') {
    return NextResponse.json({ error: 'Only the owner can upload' }, { status: 403 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const blob = await put(`products/${Date.now()}-${file.name}`, file, {
      access: 'public',
    })

    return NextResponse.json({ url: blob.url })
  } catch (error) {
    console.error('[v0] Upload error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
