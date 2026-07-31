import type { Preset, Tarefa, FaseId } from '../lib/types'
import { MODO_SESSAO, FASES } from '../lib/types'
import type { usePomodoro } from '../hooks/usePomodoro'
import { TimerDial } from '../components/TimerDial'
import { SessionTabs } from '../components/SessionTabs'
import { TimerControls } from '../components/TimerControls'
import { TaskRow } from '../components/TaskRow'
import { Badge } from '../components/Badge'

const MODE_NOTE: Record<FaseId, string> = {
  foco: "One task, phone face down. If you're interrupted, the round doesn't count.",
  pausaCurta: 'Stand up. Look at something more than six metres away.',
  pausaLonga: 'Eat, walk, or do nothing. This is when the reading settles.',
}

interface TimerViewProps {
  timer: ReturnType<typeof usePomodoro>
  preset: Preset
  tarefas: Tarefa[]
  tarefaAtiva: Tarefa | null
  onEscolherTarefa: (id: string) => void
  focusMode: boolean
}

export function TimerView({
  timer,
  preset,
  tarefas,
  tarefaAtiva,
  onEscolherTarefa,
  focusMode,
}: TimerViewProps) {
  const inverse = focusMode
  const panel = inverse
    ? 'border-white/[0.14] bg-white/[0.045] backdrop-blur-lg'
    : 'border-gray-200 bg-white shadow-s'
  const abertas = tarefas.filter((t) => !t.concluida)

  return (
    <div className="grid h-full gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.9fr)]">
      {/* ===== Dial panel ===== */}
      <section
        className={`relative flex min-h-[640px] flex-col items-center justify-center gap-8 overflow-hidden rounded-[32px] border px-8 py-16 transition-colors duration-500 ${panel}`}
      >
        <div className="absolute left-8 right-8 top-6 flex items-center justify-between">
          <div className={`eyebrow ${inverse ? 'text-white/50' : 'text-gray-500'}`}>Session</div>
          <div
            className="flex gap-1.5"
            aria-label={`Round ${timer.rodadaAtual} of ${timer.totalRodadas}`}
          >
            {Array.from({ length: timer.totalRodadas }, (_, i) => {
              const n = i + 1
              return (
                <span
                  key={n}
                  className="h-1 w-[22px] rounded-full transition-colors duration-200"
                  style={{
                    background:
                      n < timer.rodadaAtual
                        ? inverse ? 'var(--color-gray-0)' : 'var(--session-focus)'
                        : n === timer.rodadaAtual
                          ? inverse ? 'rgba(255,255,255,.55)' : 'var(--color-violet-300)'
                          : inverse ? 'rgba(255,255,255,.16)' : 'var(--color-gray-200)',
                  }}
                />
              )
            })}
          </div>
        </div>

        <SessionTabs valor={timer.fase} onChange={timer.selecionarFase} inverso={inverse} />

        <TimerDial
          restante={timer.restante}
          total={preset[timer.fase] * 60}
          modo={MODO_SESSAO[timer.fase]}
          rodando={timer.ativo}
          size={310}
          espessura={13}
          inverso={inverse}
          rotulo={`${FASES[timer.fase].label} · round ${timer.rodadaAtual} of ${timer.totalRodadas}`}
        />

        <TimerControls
          rodando={timer.ativo}
          onToggle={timer.ativo ? timer.pausar : timer.iniciar}
          onReset={timer.resetar}
          onSkip={timer.pular}
          inverso={inverse}
        />

        <div className="grid max-w-[44ch] gap-2 text-center">
          <div className={`text-[15px] ${inverse ? 'text-white' : 'text-gray-950'}`}>
            {tarefaAtiva ? (
              <>
                Working on <strong className="font-semibold">{tarefaAtiva.titulo}</strong>
              </>
            ) : (
              'Pick a task on the right to attach it to this session.'
            )}
          </div>
          <div className={`text-xs ${inverse ? 'text-white/70' : 'text-gray-500'}`}>
            {MODE_NOTE[timer.fase]}
          </div>
        </div>
      </section>

      {/* ===== Today's queue ===== */}
      <section
        className={`flex flex-col gap-6 rounded-[32px] border p-8 transition-colors duration-500 ${panel}`}
      >
        <div className="flex items-center justify-between">
          <h2
            className={`display m-0 text-[19px] font-semibold leading-[1.28] ${
              inverse ? 'text-white' : 'text-gray-950'
            }`}
          >
            Today's queue
          </h2>
          <Badge tom={inverse ? 'glass' : 'accent'}>{abertas.length} left</Badge>
        </div>

        <div className="grid gap-3">
          {tarefas.length === 0 && (
            <p className={`text-[13.5px] ${inverse ? 'text-white/70' : 'text-gray-500'}`}>
              Nothing queued yet — add tasks on the Tasks screen.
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
              inverso={inverse}
              onSelect={() => onEscolherTarefa(t.id)}
            />
          ))}
        </div>

        <div
          className={`mt-auto rounded-[22px] p-5 ${inverse ? 'bg-white/[0.06]' : 'bg-gray-100'}`}
        >
          <div className={`eyebrow mb-3 ${inverse ? 'text-white/50' : 'text-gray-500'}`}>
            The method
          </div>
          <p className={`m-0 text-[13.5px] leading-[1.55] ${inverse ? 'text-white/70' : 'text-gray-500'}`}>
            {preset.foco} minutes of focus, {preset.pausaCurta} minutes off.
            After {preset.rodadas} rounds, take {preset.pausaLonga}. One task
            per pomodoro.
          </p>
        </div>
      </section>
    </div>
  )
}
