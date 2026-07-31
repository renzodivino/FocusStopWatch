import type { Tarefa } from '../lib/types'
import {
  diasSeguidos,
  formatarHoras,
  gradeConstancia,
  totalRodadas,
  ultimaSemana,
} from '../lib/storage'
import { hojeISO } from '../lib/time'
import { StreakGrid } from '../components/StreakGrid'
import { Stat } from '../components/Stat'
import { Badge } from '../components/Badge'

interface StatsViewProps {
  historico: Record<string, number>
  historicoMin: Record<string, number>
  tarefas: Tarefa[]
}

export function StatsView({ historico, historicoMin, tarefas }: StatsViewProps) {
  const total = totalRodadas(historico)
  const sequencia = diasSeguidos(historico)
  const hoje = historico[hojeISO()] ?? 0
  const minutosTotais = Object.values(historicoMin).reduce((s, n) => s + n, 0)
  const diasComRodada = Object.values(historico).filter((n) => n > 0).length
  const mediaDiaria = diasComRodada > 0 ? (total / diasComRodada).toFixed(1) : '0'

  const semana = ultimaSemana(historico)
  const pico = Math.max(1, ...semana.map((d) => d.rodadas))

  const porMateria = tarefas.reduce<Record<string, number>>((acc, t) => {
    if (t.feitas === 0) return acc
    const chave = t.materia || 'Sem matéria'
    acc[chave] = (acc[chave] ?? 0) + t.feitas
    return acc
  }, {})
  const materias = Object.entries(porMateria).sort((a, b) => b[1] - a[1]).slice(0, 5)
  const totalMaterias = materias.reduce((s, [, n]) => s + n, 0)

  return (
    <div className="grid gap-4">
      {/* ===== Semestre ===== */}
      <section className="rounded-[32px] border border-gray-200 bg-white p-10 shadow-s">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="display text-[30px] font-semibold tracking-tight text-gray-950">
              Seu semestre até aqui
            </h1>
            <p className="mt-2 text-[15px] text-gray-500">
              Constância vale mais que intensidade — o quadro é o registro
              honesto.
            </p>
          </div>
          <Badge tom="accent">
            {sequencia} dia{sequencia === 1 ? '' : 's'} seguido{sequencia === 1 ? '' : 's'}
          </Badge>
        </div>

        <div className="mb-10 mt-8 flex flex-wrap gap-x-20 gap-y-8">
          <Stat grande valor={String(total)} rotulo="Rodadas no semestre" />
          <Stat grande valor={formatarHoras(minutosTotais)} rotulo="Tempo focado" />
          <Stat grande valor={String(hoje)} rotulo="Rodadas hoje" />
          <Stat grande valor={mediaDiaria} rotulo="Média por dia ativo" />
        </div>

        <div className="overflow-x-auto">
          <StreakGrid
            celulas={gradeConstancia(historico, 12)}
            max={8}
            rotulo="Últimas 12 semanas · quanto mais escuro, mais rodadas"
          />
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* ===== Esta semana ===== */}
        <section className="rounded-[22px] border border-gray-200 bg-white p-8 shadow-xs">
          <h3 className="display mb-8 text-[19px] font-semibold text-gray-950">Esta semana</h3>
          <div className="flex h-[150px] items-end gap-4">
            {semana.map((d, i) => (
              <div key={`${d.dia}-${i}`} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                <span className="digits text-xs text-gray-500">{d.rodadas}</span>
                <div
                  className="w-full rounded-[10px] transition-all duration-500"
                  style={{
                    height: `${(d.rodadas / pico) * 100}%`,
                    minHeight: d.rodadas > 0 ? 8 : 3,
                    background:
                      d.rodadas === pico && d.rodadas > 0
                        ? 'var(--session-focus)'
                        : 'var(--color-violet-100)',
                  }}
                />
                <span className="text-xs text-gray-400">{d.dia}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ===== Onde o tempo foi ===== */}
        <section className="rounded-[22px] border border-gray-200 bg-white p-8 shadow-xs">
          <h3 className="display mb-8 text-[19px] font-semibold text-gray-950">
            Onde o tempo foi
          </h3>
          {materias.length === 0 ? (
            <p className="text-[13.5px] text-gray-500">
              Complete rodadas com tarefas na fila e a divisão por matéria
              aparece aqui.
            </p>
          ) : (
            <div className="grid gap-5">
              {materias.map(([nome, n]) => (
                <div key={nome}>
                  <div className="mb-1.5 flex justify-between text-[13.5px]">
                    <span className="text-gray-700">{nome}</span>
                    <span className="digits text-gray-500">
                      {n} · {Math.round((n / totalMaterias) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(n / totalMaterias) * 100}%`,
                        background: 'var(--session-focus)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {total === 0 && (
        <p className="text-center text-[15px] text-gray-500">
          Nenhuma rodada registrada ainda. A primeira pinta o primeiro quadrado.
        </p>
      )}
    </div>
  )
}
