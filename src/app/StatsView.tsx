import { diasSeguidos, gradeConstancia, totalRodadas } from '../lib/storage'
import { hojeISO } from '../lib/time'
import { Heatmap } from '../components/Heatmap'

interface StatsViewProps {
  historico: Record<string, number>
}

export function StatsView({ historico }: StatsViewProps) {
  const total = totalRodadas(historico)
  const sequencia = diasSeguidos(historico)
  const hoje = historico[hojeISO()] ?? 0
  const celulas = gradeConstancia(historico, 12)

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <p className="eyebrow text-mute">O registro que não dá para discutir</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Estatísticas</h1>
      <p className="mt-3 max-w-xl text-pretty leading-relaxed text-mute">
        Cada rodada concluída escurece um quadrado. Um semestre inteiro vira uma
        única imagem — e os buracos ensinam tanto quanto as sequências.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        <div className="rounded-lg border border-line bg-card p-7">
          <p className="digits text-5xl font-medium">{total}</p>
          <p className="eyebrow mt-3 text-mute">Rodadas no semestre</p>
        </div>
        <div className="rounded-lg border border-line bg-card p-7">
          <p className="digits text-5xl font-medium">{sequencia}</p>
          <p className="eyebrow mt-3 text-mute">
            Dia{sequencia === 1 ? '' : 's'} seguido{sequencia === 1 ? '' : 's'}
          </p>
        </div>
        <div className="rounded-lg border border-line bg-card p-7">
          <p className="digits text-5xl font-medium">{hoje}</p>
          <p className="eyebrow mt-3 text-mute">Rodadas hoje</p>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-card p-6">
        <Heatmap celulas={celulas} />
        <p className="eyebrow mt-5 text-faint">
          Doze semanas — quanto mais escuro, mais rodadas
        </p>
      </div>

      {total === 0 && (
        <p className="mt-10 text-center text-sm text-mute">
          Nenhuma rodada registrada ainda. A primeira pinta o primeiro quadrado.
        </p>
      )}
    </div>
  )
}
