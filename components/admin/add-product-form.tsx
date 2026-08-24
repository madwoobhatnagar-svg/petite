'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { addProduct } from '@/app/actions'
import { Bow } from '@/components/bow'

export function AddProductForm() {
  const [state, formAction, pending] = useActionState(addProduct, null)
  const [imageUrl, setImageUrl] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset()
      setImageUrl('')
    }
  }, [state])

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setUploadError('')
    try {
      const body = new FormData()
      body.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Upload failed')
      setImageUrl(data.url)
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex flex-col gap-4 rounded-[2rem] border border-border bg-card p-6"
    >
      <div className="flex items-center gap-2">
        <Bow className="h-5 w-8" />
        <h2 className="font-serif text-xl italic text-foreground">
          add a little treasure
        </h2>
      </div>

      <input type="hidden" name="imageUrl" value={imageUrl} />

      <label className="group relative flex aspect-video cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-border bg-secondary/40 transition hover:border-primary">
        {imageUrl ? (
          <Image
            src={imageUrl || '/placeholder.svg'}
            alt="preview"
            fill
            className="object-cover"
          />
        ) : (
          <span className="px-4 text-center text-sm italic text-muted-foreground">
            {uploading ? 'uploading your photo…' : 'tap to upload a photo'}
          </span>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="sr-only"
        />
      </label>
      {uploadError ? (
        <p className="text-xs italic text-destructive">{uploadError}</p>
      ) : null}

      <input
        name="name"
        required
        placeholder="name it something pretty"
        className="rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
      />
      <textarea
        name="description"
        rows={2}
        placeholder="describe it sweetly…"
        className="resize-none rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
      />
      <div className="flex items-center gap-2">
        <span className="font-serif text-lg text-primary">$</span>
        <input
          name="price"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          className="w-32 rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
        />
      </div>

      {state?.error ? (
        <p className="text-xs italic text-destructive">{state.error}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending || uploading}
        className="rounded-full bg-primary px-6 py-3 font-serif italic text-primary-foreground transition hover:brightness-105 disabled:opacity-60"
      >
        {pending ? 'placing on the shelf…' : 'add to shop'}
      </button>
    </form>
  )
}
