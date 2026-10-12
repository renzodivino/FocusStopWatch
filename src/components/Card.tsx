import type { CSSProperties, ReactNode } from 'react'

type Variante = 'plain' | 'sunken' | 'elevated' | 'inverse'

interface CardProps {
  variante?: Variante
  interativo?: boolean
  onClick?: () => void
  className?: string
  style?: CSSProperties
  children: ReactNode
}

const VARIANTES: Record<Variante, string> = {
  plain: 'border border-gray-200 bg-white shadow-xs',
  sunken: 'border border-transparent bg-gray-100',
  elevated: 'border border-transparent bg-white shadow-m',
  inverse: 'border border-white/[0.14] bg-gray-900 text-white',
}

export function Card({
  variante = 'plain',
  interativo = false,
  onClick,
  className = '',
  style,
  children,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`rounded-[22px] p-6 transition-all duration-200 ${VARIANTES[variante]} ${
        interativo ? 'hover:-translate-y-0.5 hover:shadow-l' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}
