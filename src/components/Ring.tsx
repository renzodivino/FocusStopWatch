import type { ReactNode } from 'react'

interface RingProps {
  size?: number
  stroke?: number
  progresso: number
  trilha: string
  preenchimento: string
  children?: ReactNode
}

export function Ring({
  size = 320,
  stroke = 8,
  progresso,
  trilha,
  preenchimento,
  children,
}: RingProps) {
  const raio = (size - stroke) / 2
  const circunferencia = 2 * Math.PI * raio
  const offset = circunferencia * (1 - Math.min(1, Math.max(0, progresso)))

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={raio}
          fill="none"
          strokeWidth={stroke}
          className={trilha}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={raio}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={circunferencia}
          strokeDashoffset={offset}
          className={`${preenchimento} transition-[stroke-dashoffset] duration-1000 ease-linear`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  )
}
