import type { CSSProperties, ReactNode } from 'react'

interface SectionHeadingProps {
  titulo: string
  descricao?: string
  eyebrow?: string
  acoes?: ReactNode
  empilhado?: boolean
  inverso?: boolean
  className?: string
  style?: CSSProperties
}

export function SectionHeading({
  titulo,
  descricao,
  eyebrow,
  acoes,
  empilhado = false,
  inverso = false,
  className = '',
  style,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-8 flex justify-between gap-6 ${
        empilhado ? 'flex-col items-start' : 'flex-row items-end'
      } ${className}`}
      style={style}
    >
      <div className={empilhado ? '' : 'max-w-[48ch]'}>
        {eyebrow && (
          <div className={`eyebrow mb-3 ${inverso ? 'text-white/70' : 'text-gray-500'}`}>
            {eyebrow}
          </div>
        )}
        <h2
          className={`display m-0 text-pretty text-[30px] font-semibold leading-[1.28] tracking-tight ${
            inverso ? 'text-white' : 'text-gray-950'
          }`}
        >
          {titulo}
        </h2>
        {descricao && (
          <p
            className={`mt-3 max-w-[52ch] text-pretty text-[15px] leading-[1.55] ${
              inverso ? 'text-white/70' : 'text-gray-500'
            }`}
          >
            {descricao}
          </p>
        )}
      </div>
      {acoes && <div className="flex shrink-0 gap-2">{acoes}</div>}
    </div>
  )
}
