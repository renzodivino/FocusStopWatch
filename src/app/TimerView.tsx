import type { Preset, Tarefa, FaseId } from '../lib/types'
import { MODO_SESSAO } from '../lib/types'
import type { usePomodoro } from '../hooks/usePomodoro'
import { TimerDial } from '../components/TimerDial'
import { SessionTabs } from '../components/SessionTabs'
import { TimerControls } from '../components/TimerControls'
import { TaskRow } from '../components/TaskRow'
import { Badge } from '../components/Badge'

const NOTAS: Record<FaseId, string> = {
  foco: 'Uma tarefa, celular virado para baixo. Se te interromperem, a rodada não conta.',
  pausaCurta: 'Levanta. Olha para algo a mais de seis metros de distância.',
  pausaLonga: 'Coma, caminhe ou não faça nada. É agora que a leitura assenta.',
}

const ROTULO_FASE: Record<FaseId, string> = {
  foco: 'Foco',
  pausaCurta: 'Pausa curta',
  pausaLonga: 'Pausa longa',
}

interface TimerViewProps {
  timer: ReturnType<typeof usePomodoro>
  preset: Preset
  tarefas: Tarefa[]
  tarefaAtiva: Tarefa | null
  onEscolherTarefa: (id: string) => void
  quieto: boolean
}

export function TimerView({
  timer,
  preset,
  tarefas,
  tarefaAtiva,
  onEscolherTarefa,
  quieto,
}: TimerViewProps) {
  const painel = quieto
    ? 'border-white/[0.14] bg-white/[0.045] backdrop-blur-lg'
    : 'border-gray-200 bg-white shadow-s'
  const abertas = tarefas.filter((t) => !t.concluida)

  return (
    <div className="grid h-full gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.9fr)]">
      {/* ===== Painel do dial ===== */}
      <section
        className={`relative flex min-h-[640px] flex-col items-center justify-center gap-8 overflow-hidden rounded-[32px] border px-8 py-16 transition-colors duration-500 ${painel}`}
      >
        <div className="absolute left-8 right-8 top-6 flex items-center justify-between">
          <div className={`eyebrow ${quieto ? 'text-white/50' : 'text-gray-500'}`}>
            {preset.nome}
          </div>
          <div className="flex gap-1.5" aria-label={`Rodada ${timer.rodadaAtual} de ${timer.totalRodadas}`}>
            {Array.from({ length: timer.totalRodadas }, (_, i) => {
              const n = i + 1
              return (
                <span
                  key={n}
                  className="h-1 w-[22px] rounded-full transition-colors duration-200"
                  style={{
                    background:
                      n < timer.rodadaAtual
                        ? quieto ? 'var(--color-gray-0)' : 'var(--session-focus)'
                        : n === timer.rodadaAtual
                          ? quieto ? 'rgba(255,255,255,.55)' : 'var(--color-violet-300)'
                          : quieto ? 'rgba(255,255,255,.16)' : 'var(--color-gray-200)',
                  }}
                />
              )
            })}
          </div>
        </div>

        <SessionTabs valor={timer.fase} onChange={timer.selecionarFase} inverso={quieto} />

        <TimerDial
          restante={timer.restante}
          total={preset[timer.fase] * 60}
          modo={MODO_SESSAO[timer.fase]}
          rodando={timer.ativo}
          size={310}
          espessura={13}
          inverso={quieto}
          rotulo={`${ROTULO_FASE[timer.fase]} · rodada ${timer.rodadaAtual} de ${timer.totalRodadas}`}
        />

        <TimerControls
          rodando={timer.ativo}
          onToggle={timer.ativo ? timer.pausar : timer.iniciar}
          onReset={timer.resetar}
          onSkip={timer.pular}
          inverso={quieto}
        />

        <div className="grid max-w-[44ch] gap-2 text-center">
          <div className={`text-[15px] ${quieto ? 'text-white' : 'text-gray-950'}`}>
            {tarefaAtiva ? (
              <>
                Trabalhando em{' '}
                <strong className="font-semibold">{tarefaAtiva.titulo}</strong>
              </>
            ) : (
              'Escolha uma tarefa ao lado para amarrar a esta sessão.'
            )}
          </div>
          <div className={`text-xs ${quieto ? 'text-white/70' : 'text-gray-500'}`}>
            {NOTAS[timer.fase]}
          </div>
        </div>
      </section>

      {/* ===== Fila de hoje ===== */}
      <section
        className={`flex flex-col gap-6 rounded-[32px] border p-8 transition-colors duration-500 ${painel}`}
      >
        <div className="flex items-center justify-between">
          <h2
            className={`display text-[19px] font-semibold ${
              quieto ? 'text-white' : 'text-gray-950'
            }`}
          >
            Fila de hoje
          </h2>
          <Badge tom={quieto ? 'glass' : 'accent'}>
            {abertas.length} na fila
          </Badge>
        </div>

        <div className="grid gap-3">
          {tarefas.length === 0 && (
            <p className={`text-[13.5px] ${quieto ? 'text-white/70' : 'text-gray-500'}`}>
              Fila vazia. Monte o bloco de hoje na aba Fila antes de apertar
              start.
            </p>
          )}
          {tarefas.map((t) => (
            <TaskRow
              key={t.id}
              titulo={t.titulo}
              materia={t.materia}
              feitas={t.feitas}
              estimadas={t.estimadas}
              concluida={t.concluida}
              ativa={t.id === tarefaAtiva?.id}
              inverso={quieto}
              onSelect={() => onEscolherTarefa(t.id)}
            />
          ))}
        </div>

        <div
          className={`mt-auto rounded-[22px] p-5 ${
            quieto ? 'bg-white/[0.06]' : 'bg-gray-100'
          }`}
        >
          <div className={`eyebrow mb-3 ${quieto ? 'text-white/50' : 'text-gray-500'}`}>
            O método
          </div>
          <p className={`text-[13.5px] leading-relaxed ${quieto ? 'text-white/70' : 'text-gray-500'}`}>
            {preset.foco} minutos de foco, {preset.pausaCurta} de pausa. Depois
            de {preset.rodadas} rodadas, tire {preset.pausaLonga}. Uma tarefa
            por rodada.
          </p>
        </div>
      </section>
    </div>
  )
}
