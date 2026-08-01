import type { CSSProperties, ReactNode } from 'react'

/* Peças decorativas do design — marca-texto, palavra azul,
   doodles geométricos e os anéis tracejados do hero. */

/* Marca-texto atrás de uma palavra do título (geometria no .mark do CSS) */
export function Hl({ children }: { children: ReactNode }) {
  return (
    <span className="mark">
      <span className="mark-bg" aria-hidden="true" />
      <span className="mark-word">{children}</span>
    </span>
  )
}

export function Azul({ children }: { children: ReactNode }) {
  return <span className="text-blue-600">{children}</span>
}

export function LogoAnel({ tamanho = 22, cor = 'var(--color-blue-600)' }: { tamanho?: number; cor?: string }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" aria-hidden="true" className="block">
      <circle
        cx={12}
        cy={12}
        r={9}
        fill="none"
        stroke={cor}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeDasharray="44 13"
        transform="rotate(120 12 12)"
      />
    </svg>
  )
}

type Forma = 'plus' | 'bola' | 'fatia' | 'check' | 'pilula'

interface DoodleProps {
  forma: Forma
  cor?: string
  contorno?: boolean
  tamanho?: number
  className?: string
  style?: CSSProperties
}

/* Confete geométrico chapado — sempre decorativo, posicione pelo className */
export function Doodle({
  forma,
  cor = 'var(--color-sun-500)',
  contorno = false,
  tamanho = 40,
  className = '',
  style,
}: DoodleProps) {
  const traco = contorno
    ? { stroke: '#0b0b0a', strokeWidth: 7, strokeLinejoin: 'round' as const }
    : {}
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={style}
    >
      {forma === 'plus' && <path d="M36 10h28v26h26v28H64v26H36V64H10V36h26z" fill={cor} {...traco} />}
      {forma === 'bola' && <circle cx={50} cy={50} r={38} fill={cor} {...traco} />}
      {forma === 'fatia' && <path d="M88 88H14A74 74 0 0 1 88 14Z" fill={cor} {...traco} />}
      {forma === 'pilula' && (
        <rect x={12} y={36} width={76} height={28} rx={14} fill={cor} {...traco} transform="rotate(-24 50 50)" />
      )}
      {forma === 'check' && (
        <polyline
          points="18,54 42,78 84,22"
          fill="none"
          stroke={cor}
          strokeWidth={15}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}

/* Anéis concêntricos tracejados que preenchem o fundo do hero */
export function Aneis({ className = '', cor = '#94a8cc' }: { className?: string; cor?: string }) {
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {[190, 330, 480, 640, 820].map((r) => (
        <circle
          key={r}
          cx={600}
          cy={210}
          r={r}
          fill="none"
          stroke={cor}
          strokeOpacity={0.38}
          strokeWidth={1.2}
          strokeDasharray="2 8"
        />
      ))}
    </svg>
  )
}
