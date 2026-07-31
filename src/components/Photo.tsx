import type { CSSProperties, ReactNode } from 'react'

interface PhotoProps {
  src?: string
  alt?: string
  ratio?: string
  radius?: string
  tom?: 'neutral' | 'accent'
  overlay?: 'none' | 'bottom' | 'full'
  placeholder?: 'center' | 'corner' | 'none'
  zoom?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/** Poço de imagem com placeholder quando não há foto. */
export function Photo({
  src,
  alt = '',
  ratio = '4 / 3',
  radius = '16px',
  tom = 'neutral',
  overlay = 'none',
  placeholder = 'center',
  zoom = false,
  className = '',
  style,
  children,
}: PhotoProps) {
  const scrim =
    overlay === 'bottom' ? 'var(--scrim-bottom)' : overlay === 'full' ? 'var(--scrim-full)' : 'none'
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        aspectRatio: ratio,
        borderRadius: radius,
        background: tom === 'accent' ? 'var(--photo-fallback-accent)' : 'var(--photo-fallback)',
        ...style,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`absolute inset-0 h-full w-full object-cover ${
            zoom ? 'transition-transform duration-[420ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]' : ''
          }`}
        />
      ) : placeholder === 'corner' ? (
        <span className="pointer-events-none absolute bottom-3 left-3.5 max-w-[calc(100%-28px)] text-xs uppercase tracking-[0.04em] text-white/55">
          {alt || 'Image'}
        </span>
      ) : placeholder === 'center' ? (
        <span className="eyebrow absolute inset-0 grid place-items-center px-3 text-center text-white/80">
          {alt || 'Image'}
        </span>
      ) : null}
      {scrim !== 'none' && (
        <span className="pointer-events-none absolute inset-0" style={{ background: scrim }} />
      )}
      {children}
    </div>
  )
}
