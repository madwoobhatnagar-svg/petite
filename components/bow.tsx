import { cn } from '@/lib/utils'

export function Bow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 64"
      aria-hidden="true"
      className={cn('text-primary', className)}
      fill="currentColor"
    >
      {/* left loop */}
      <path
        d="M50 32C40 14 22 8 12 16C2 24 4 44 16 50C28 56 44 46 50 32Z"
        opacity="0.9"
      />
      {/* right loop */}
      <path
        d="M50 32C60 14 78 8 88 16C98 24 96 44 84 50C72 56 56 46 50 32Z"
        opacity="0.9"
      />
      {/* left tail */}
      <path d="M48 34C40 44 30 56 24 62L34 60C41 52 47 44 50 38Z" opacity="0.75" />
      {/* right tail */}
      <path d="M52 34C60 44 70 56 76 62L66 60C59 52 53 44 50 38Z" opacity="0.75" />
      {/* knot */}
      <ellipse cx="50" cy="33" rx="8" ry="10" />
    </svg>
  )
}
