import type { ReactNode } from 'react'

export type ModoSessao = 'focus' | 'short' | 'long'

interface TimerDialProps {
  restante: number
  total: number
  modo: ModoSessao
  rodando: boolean
  size?: number
  espessura?: number
  rotulo?: string
  inverso?: boolean
  children?: ReactNode
}

function pad(n: number): string {
  return String(Math.floor(n)).padStart(2, '0')
}

/** O anel esvazia conforme o tempo passa — progresso é o que resta, não o que foi. */
export function TimerDial({
  restante,
  total,
  modo,
  rodando,
  size = 320,
  espessura = 10,
  rotulo,
  inverso = false,
  children,
}: TimerDialProps) {
  const pct = total > 0 ? Math.max(0, Math.min(1, restante / total)) : 0
  const r = (size - espessura) / 2
  const circunferencia = 2 * Math.PI * r
  const corArco = inverso ? 'var(--color-gray-0)' : `var(--session-${modo})`
  const angulo = ((-90 + pct * 360) * Math.PI) / 180
  const knob = {
    x: size / 2 + r * Math.cos(angulo),
    y: size / 2 + r * Math.sin(angulo),
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full transition-opacity duration-500"
        style={{
          inset: '-14%',
          opacity: rodando ? 1 : 0.45,
          background: inverso
            ? 'radial-gradient(circle, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 62%)'
            : 'radial-gradient(circle, var(--color-violet-50) 0%, rgba(255,255,255,0) 64%)',
        }}
      />
      <svg width={size} height={size} className="relative block">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={Math.max(0, r - espessura * 1.1)}
          fill={inverso ? 'rgba(255,255,255,.03)' : 'var(--color-gray-25)'}
        />
        <g style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={espessura}
            strokeLinecap="round"
            stroke={inverso ? 'var(--dial-track-inverse)' : 'var(--dial-track)'}
            opacity={inverso ? 1 : 0.55}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={espessura}
            strokeLinecap="round"
            stroke={corArco}
            strokeDasharray={circunferencia}
            strokeDashoffset={circunferencia * (1 - pct)}
            style={{ transition: 'stroke-dashoffset 220ms linear, stroke 220ms var(--ease-standard)' }}
          />
        </g>
        <circle
          cx={knob.x}
          cy={knob.y}
          r={espessura * 0.62}
          fill={inverso ? 'var(--color-gray-0)' : 'var(--color-gray-0)'}
          stroke={corArco}
          strokeWidth={Math.max(2, espessura * 0.3)}
          style={{ transition: 'cx 220ms linear, cy 220ms linear' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        {rotulo && (
          <div className={`eyebrow ${inverso ? 'text-white/70' : 'text-gray-500'}`}>{rotulo}</div>
        )}
        <div
          className={`digits font-medium transition-opacity duration-200 ${
            inverso ? 'text-white' : 'text-gray-950'
          }`}
          style={{ fontSize: Math.round(size * 0.27), lineHeight: 1, opacity: rodando ? 1 : 0.55 }}
        >
          {pad(restante / 60)}:{pad(restante % 60)}
        </div>
        {children}
      </div>
    </div>
  )
}
