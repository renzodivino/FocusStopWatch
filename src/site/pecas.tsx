/* Peças de UI do design novo compartilhadas pelas páginas do site:
   chips de duração, barras de rodada, anel estático, heatmap e cartão de preset. */

type TomChip = 'blue' | 'neutral' | 'dark'

const CHIP_TONS: Record<TomChip, string> = {
  blue: 'bg-blue-50 text-blue-700',
  neutral: 'bg-gray-100 text-gray-700',
  dark: 'bg-gray-950 text-white',
}

export function Chip({ tom = 'neutral', children }: { tom?: TomChip; children: string }) {
  return (
    <span
      className={`digits inline-flex h-7 items-center whitespace-nowrap rounded-full px-3 text-xs font-semibold ${CHIP_TONS[tom]}`}
    >
      {children}
    </span>
  )
}

/* Barras horizontais de progresso de rodadas — azuis feitas, cinza por fazer */
export function Barras({
  total,
  feitas,
  rotulo,
  className = '',
}: {
  total: number
  feitas: number
  rotulo?: string
  className?: string
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className="h-1.5 flex-1 rounded-full"
          style={{
            background: i < feitas ? 'var(--color-blue-600)' : 'var(--color-gray-300)',
            opacity: i < feitas ? 1 - i * 0.14 : 0.6,
          }}
        />
      ))}
      {rotulo && <span className="digits ml-1 shrink-0 text-xs text-gray-500">{rotulo}</span>}
    </div>
  )
}

/* Anel azul estático dos mockups — grosso, com pino no topo */
export function AnelEstatico({
  rotulo,
  tempo,
  size = 240,
  fracao = 1,
}: {
  rotulo: string
  tempo: string
  size?: number
  fracao?: number
}) {
  const espessura = Math.max(10, Math.round(size * 0.055))
  const r = (size - espessura - 6) / 2
  const circ = 2 * Math.PI * r
  const angulo = ((-90 + fracao * 360) * Math.PI) / 180
  const pino = {
    x: size / 2 + r * Math.cos(angulo),
    y: size / 2 + r * Math.sin(angulo),
  }
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true" className="block">
        <circle cx={size / 2} cy={size / 2} r={r} fill="#fff" stroke="var(--color-gray-100)" strokeWidth={espessura} />
        <g style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--color-blue-600)"
            strokeWidth={espessura}
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - fracao)}
          />
        </g>
        <circle
          cx={pino.x}
          cy={pino.y}
          r={espessura * 0.4}
          fill="#fff"
          stroke="var(--color-blue-600)"
          strokeWidth={Math.max(2, espessura * 0.22)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="eyebrow text-gray-500">{rotulo}</span>
        <span
          className="digits font-semibold text-gray-600"
          style={{ fontSize: Math.round(size * 0.21), lineHeight: 1 }}
        >
          {tempo}
        </span>
      </div>
    </div>
  )
}

/* Heatmap do quadro de constância — 12 colunas (semanas), tons amostrados do PDF */
const NIVEIS_HEAT = ['#ededeb', '#d5e5ff', '#8ebaff', '#2f7bff', '#0f4ab4']

function nivelDeterministico(i: number): number {
  return [1, 3, 2, 4, 0, 2, 3, 1, 4, 2, 0, 3, 2, 1, 4, 3, 0, 2, 4, 1, 3, 2, 4, 0][i % 24]
}

export function Heatmap({
  semanas = 12,
  linhas = 7,
  celula = 13,
  rotulo,
  className = '',
}: {
  semanas?: number
  linhas?: number
  celula?: number
  rotulo?: string
  className?: string
}) {
  return (
    <div className={className}>
      <div
        role="img"
        aria-label="Quadro de constância — uma coluna por semana"
        className="flex justify-between gap-2"
      >
        {Array.from({ length: semanas }, (_, s) => (
          <div key={s} className="grid gap-1.5">
            {Array.from({ length: linhas }, (_, l) => (
              <span
                key={l}
                className="rounded-[4px]"
                style={{
                  width: celula,
                  height: celula,
                  background: NIVEIS_HEAT[nivelDeterministico(s * linhas + l)],
                }}
              />
            ))}
          </div>
        ))}
      </div>
      {rotulo && <div className="mt-4 text-xs text-gray-500">{rotulo}</div>}
    </div>
  )
}

/* Cartão de preset do design novo — "CLÁSSICO · Primeira rodada" */
export function CartaoPreset({
  eyebrow = 'Clássico',
  nome,
  foco,
  pausa,
  longa,
  rodadas,
  className = '',
}: {
  eyebrow?: string
  nome: string
  foco: number
  pausa: number
  longa: number
  rodadas: number
  className?: string
}) {
  const totalMin = rodadas * foco + (rodadas - 1) * pausa + longa
  return (
    <div
      className={`rounded-[20px] border border-blue-200 bg-white p-6 shadow-[0_0_0_4px_var(--color-blue-50),var(--shadow-m)] ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="eyebrow text-gray-500">{eyebrow}</div>
          <div className="display mt-1.5 text-[20px] font-bold tracking-[-0.02em] text-gray-950">{nome}</div>
        </div>
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-600 text-xs text-white">
          ✓
        </span>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Chip tom="blue">{`${foco} min foco`}</Chip>
        <Chip>{`${pausa} min pausa`}</Chip>
        <Chip tom="dark">{`${longa} min longa`}</Chip>
      </div>
      <Barras
        className="mt-5"
        total={rodadas}
        feitas={rodadas - 1}
        rotulo={`${rodadas} rodadas · ${totalMin} min`}
      />
    </div>
  )
}
