interface HeatmapProps {
  celulas: { data: string; rodadas: number }[]
  escuro?: boolean
}

function tom(rodadas: number, escuro: boolean): string {
  const claros = ['bg-ink/[0.05]', 'bg-ink/25', 'bg-ink/45', 'bg-ink/65', 'bg-ink/90']
  const escuros = ['bg-white/[0.07]', 'bg-white/25', 'bg-white/45', 'bg-white/65', 'bg-white/90']
  const escala = escuro ? escuros : claros
  if (rodadas <= 0) return escala[0]
  if (rodadas === 1) return escala[1]
  if (rodadas === 2) return escala[2]
  if (rodadas <= 4) return escala[3]
  return escala[4]
}

export function Heatmap({ celulas, escuro = false }: HeatmapProps) {
  return (
    <div className="grid grid-flow-col grid-rows-7 gap-1" role="img" aria-label="Quadro de constância">
      {celulas.map((c) => (
        <div
          key={c.data}
          title={`${c.data} — ${c.rodadas} rodada${c.rodadas === 1 ? '' : 's'}`}
          className={`aspect-square w-3.5 rounded-[2px] sm:w-4 ${tom(c.rodadas, escuro)}`}
        />
      ))}
    </div>
  )
}
