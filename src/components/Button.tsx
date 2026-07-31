import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variante = 'primary' | 'secondary' | 'ghost' | 'glass' | 'accent'
type Tamanho = 'sm' | 'md' | 'lg'

interface BotaoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
  tamanho?: Tamanho
  seta?: boolean
  children: ReactNode
}

const VARIANTES: Record<Variante, string> = {
  primary: 'border border-transparent bg-gray-950 text-white hover:bg-gray-800',
  secondary:
    'border border-gray-300 bg-white text-gray-950 hover:border-gray-400 hover:bg-gray-50',
  ghost: 'border border-transparent bg-transparent text-gray-950 hover:bg-gray-100',
  glass:
    'border border-[var(--border-glass)] bg-[var(--surface-glass)] text-white backdrop-blur-lg hover:bg-white/25',
  accent: 'border border-transparent bg-violet-600 text-white hover:bg-violet-700',
}

const TAMANHOS: Record<Tamanho, string> = {
  sm: 'h-9 px-4 text-[13.5px]',
  md: 'h-11 px-[22px] text-[15px]',
  lg: 'h-[54px] px-7 text-[17px]',
}

export function Botao({
  variante = 'primary',
  tamanho = 'md',
  seta = false,
  children,
  className = '',
  ...rest
}: BotaoProps) {
  const escuroBadge = variante === 'primary' || variante === 'accent'
  return (
    <button
      {...rest}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium transition-all duration-150 active:scale-[0.985] ${VARIANTES[variante]} ${TAMANHOS[tamanho]} ${seta ? 'pr-1.5' : ''} ${className}`}
    >
      <span>{children}</span>
      {seta && (
        <span
          aria-hidden="true"
          className={`grid place-items-center rounded-full text-sm transition-transform duration-200 group-hover:rotate-45 ${
            tamanho === 'lg' ? 'h-10 w-10' : 'h-8 w-8'
          } ${escuroBadge ? 'bg-white/[0.16] text-white' : 'bg-gray-950 text-white'}`}
        >
          ↗
        </span>
      )}
    </button>
  )
}

interface IconeBotaoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'solid' | 'outline' | 'glass'
  tamanho?: number
  rotulo: string
  children: ReactNode
}

const ICONE_VARIANTES = {
  solid: 'bg-gray-950 text-white hover:bg-gray-800 border border-transparent',
  outline: 'bg-transparent text-gray-950 border border-gray-300 hover:bg-gray-100',
  glass:
    'bg-[var(--surface-glass)] text-white border border-[var(--border-glass)] backdrop-blur-lg hover:bg-white/25',
}

export function IconeBotao({
  variante = 'outline',
  tamanho = 40,
  rotulo,
  children,
  className = '',
  ...rest
}: IconeBotaoProps) {
  return (
    <button
      {...rest}
      aria-label={rotulo}
      title={rotulo}
      style={{ width: tamanho, height: tamanho, fontSize: Math.round(tamanho * 0.4) }}
      className={`grid cursor-pointer place-items-center rounded-full leading-none transition-all duration-150 active:scale-[0.985] ${ICONE_VARIANTES[variante]} ${className}`}
    >
      {children}
    </button>
  )
}
