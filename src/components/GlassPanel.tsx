import type { CSSProperties, ReactNode } from 'react'

type Tom = 'light' | 'frost' | 'dark'

const TONS: Record<Tom, string> = {
  light: 'border border-[var(--border-glass)] bg-[var(--surface-glass)] text-white',
  frost: 'border border-white/60 bg-[var(--surface-glass-strong)] text-gray-950',
  dark: 'border border-white/[0.14] bg-[var(--surface-glass-dark)] text-white',
}

export function GlassPanel({
  tom = 'light',
  className = '',
  style,
  children,
}: {
  tom?: Tom
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <div
      className={`rounded-[22px] p-5 backdrop-blur-[28px] ${TONS[tom]} ${className}`}
      style={{ boxShadow: 'var(--shadow-glass)', ...style }}
    >
      {children}
    </div>
  )
}
