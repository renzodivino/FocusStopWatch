import type { ReactNode } from 'react'

type Tom = 'neutral' | 'dark' | 'accent' | 'glass' | 'outline'

const TONS: Record<Tom, string> = {
  neutral: 'bg-gray-100 text-gray-700',
  dark: 'bg-gray-950 text-white',
  accent: 'bg-violet-50 text-violet-700',
  glass: 'border border-white/30 bg-white/70 text-gray-950 backdrop-blur-lg',
  outline: 'border border-gray-200 bg-transparent text-gray-700',
}

export function Badge({ tom = 'neutral', children }: { tom?: Tom; children: ReactNode }) {
  return (
    <span
      className={`inline-flex h-7 items-center rounded-full px-3 text-xs font-medium ${TONS[tom]}`}
    >
      {children}
    </span>
  )
}
