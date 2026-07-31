import type { Tarefa } from '../lib/types'
import {
  diasSeguidos,
  gradeConstancia,
  semanaAtual,
  totalRodadas,
} from '../lib/storage'
import { StreakGrid } from '../components/StreakGrid'
import { Stat } from '../components/Stat'
import { Badge } from '../components/Badge'
import { Card } from '../components/Card'
import { SectionHeading } from '../components/SectionHeading'

interface StatsViewProps {
  historico: Record<string, number>
  historicoMin: Record<string, number>
  focosPulados: number
  tarefas: Tarefa[]
}

export function StatsView({ historico, historicoMin, focosPulados, tarefas }: StatsViewProps) {
  const total = totalRodadas(historico)
  const streak = diasSeguidos(historico)
  const minutosTotais = Object.values(historicoMin).reduce((s, n) => s + n, 0)
  const horas = `${Math.round(minutosTotais / 60)}h`
  const diasAtivos = Object.values(historico).filter((n) => n > 0).length
  const media = diasAtivos > 0 ? (total / diasAtivos).toFixed(1) : '0'
  const semSkip =
    total + focosPulados > 0 ? `${Math.round((total / (total + focosPulados)) * 100)}%` : '—'

  const week = semanaAtual(historico)
  const peak = Math.max(1, ...week.map((w) => w.rodadas))

  const porMateria = tarefas.reduce<Record<string, number>>((acc, t) => {
    if (t.feitas === 0) return acc
    acc[t.materia] = (acc[t.materia] ?? 0) + t.feitas
    return acc
  }, {})
  const subjects = Object.entries(porMateria).sort((a, b) => b[1] - a[1])
  const totalSubj = subjects.reduce((s, [, n]) => s + n, 0)

  return (
    <div className="grid gap-4">
      <div className="rounded-[32px] border border-gray-200 bg-white p-10">
        <SectionHeading
          titulo="Your term so far"
          descricao="Consistency beats intensity — the grid is the honest record."
          acoes={<Badge tom="accent">{streak}-day streak</Badge>}
        />
        <div className="mb-10 flex flex-wrap gap-x-20 gap-y-8">
          <Stat grande valor={String(total)} rotulo="Pomodoros this term" />
          <Stat grande valor={horas} rotulo="Focused time" />
          <Stat grande valor={semSkip} rotulo="Sessions finished without a skip" />
          <Stat grande valor={media} rotulo="Daily average" />
        </div>
        <div className="overflow-x-auto">
          <StreakGrid
            celulas={gradeConstancia(historico, 12)}
            max={8}
            rotulo="Last 12 weeks · darker means more pomodoros"
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card variante="plain" className="p-8">
          <h3 className="display m-0 mb-8 text-[19px] font-semibold leading-[1.28] text-gray-950">
            This week
          </h3>
          <div className="flex h-[150px] items-end gap-4">
            {week.map((w) => (
              <div key={w.dia} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                <span className="digits text-xs text-gray-500">{w.rodadas}</span>
                <div
                  className="w-full rounded-[10px] transition-all duration-500"
                  style={{
                    height: `${(w.rodadas / peak) * 100}%`,
                    minHeight: w.rodadas > 0 ? 8 : 3,
                    background:
                      w.rodadas === peak && w.rodadas > 0
                        ? 'var(--session-focus)'
                        : 'var(--color-violet-100)',
                  }}
                />
                <span className="text-xs text-gray-400">{w.dia}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card variante="plain" className="p-8">
          <h3 className="display m-0 mb-8 text-[19px] font-semibold leading-[1.28] text-gray-950">
            Where the time went
          </h3>
          {subjects.length === 0 ? (
            <p className="text-[13.5px] text-gray-500">
              Finish rounds with tasks attached and the split by subject shows
              up here.
            </p>
          ) : (
            <div className="grid gap-5">
              {subjects.map(([name, n]) => (
                <div key={name}>
                  <div className="mb-1.5 flex justify-between text-[13.5px]">
                    <span className="text-gray-700">{name}</span>
                    <span className="digits text-gray-500">
                      {n} · {Math.round((n / totalSubj) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(n / totalSubj) * 100}%`,
                        background: 'var(--session-focus)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
