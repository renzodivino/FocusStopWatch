interface StreakGridProps {
  celulas: { data: string; rodadas: number }[]
  max?: number
  rotulo?: string
}

const NIVEIS = [
  'var(--color-gray-100)',
  'var(--color-violet-100)',
  'var(--color-violet-300)',
  'var(--color-violet-500)',
  'var(--color-violet-700)',
]

export function StreakGrid({ celulas, max = 8, rotulo }: StreakGridProps) {
  return (
    <div>
      <div
        className="grid grid-flow-col gap-1"
        style={{ gridTemplateRows: 'repeat(7, 12px)' }}
        role="img"
        aria-label="Quadro de constância"
      >
        {celulas.map((c) => {
          const nivel = c.rodadas === 0 ? 0 : Math.min(4, 1 + Math.floor((c.rodadas / max) * 3.99))
          return (
            <span
              key={c.data}
              title={`${c.rodadas} rodada${c.rodadas === 1 ? '' : 's'}`}
              className="h-3 w-3 rounded-[3px]"
              style={{ background: NIVEIS[nivel] }}
            />
          )
        })}
      </div>
      {rotulo && <div className="mt-3 text-xs text-gray-500">{rotulo}</div>}
    </div>
  )
}
