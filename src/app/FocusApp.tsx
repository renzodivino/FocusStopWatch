import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FocusState, Preset, Tarefa, Ajustes } from '../lib/types'
import { carregarEstado, salvarEstado, formatarHoras } from '../lib/storage'
import { hojeISO } from '../lib/time'
import { usePomodoro } from '../hooks/usePomodoro'
import { TimerView } from './TimerView'
import { QueueView } from './QueueView'
import { StatsView } from './StatsView'
import { SettingsView } from './SettingsView'

type Aba = 'timer' | 'fila' | 'estatisticas' | 'ajustes'

const ABAS: { id: Aba; label: string; glyph: string }[] = [
  { id: 'timer', label: 'Timer', glyph: '◷' },
  { id: 'fila', label: 'Fila', glyph: '☰' },
  { id: 'estatisticas', label: 'Estatísticas', glyph: '▤' },
  { id: 'ajustes', label: 'Ajustes', glyph: '⚙' },
]

function MiniRing({ valor, meta, inverso }: { valor: number; meta: number; inverso: boolean }) {
  const size = 46
  const t = 5
  const r = (size - t) / 2
  const c = 2 * Math.PI * r
  const pct = meta > 0 ? Math.min(1, valor / meta) : 0
  return (
    <svg width={size} height={size} className="shrink-0 -rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={t}
        stroke={inverso ? 'rgba(255,255,255,.16)' : 'var(--color-gray-200)'} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={t} strokeLinecap="round"
        stroke={inverso ? 'var(--color-gray-0)' : 'var(--session-focus)'}
        strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
    </svg>
  )
}

interface FocusAppProps {
  onVoltar: () => void
}

export function FocusApp({ onVoltar }: FocusAppProps) {
  const [estado, setEstado] = useState<FocusState>(carregarEstado)
  const [aba, setAba] = useState<Aba>('timer')
  const [tarefaAtivaId, setTarefaAtivaId] = useState<string | null>(null)

  useEffect(() => {
    salvarEstado(estado)
  }, [estado])

  const presetAtivo = useMemo(
    () =>
      estado.presets.find((p) => p.id === estado.presetAtivoId) ?? estado.presets[0],
    [estado.presets, estado.presetAtivoId],
  )

  const tarefaAtiva = useMemo(() => {
    const escolhida = estado.tarefas.find((t) => t.id === tarefaAtivaId && !t.concluida)
    return escolhida ?? estado.tarefas.find((t) => !t.concluida) ?? null
  }, [estado.tarefas, tarefaAtivaId])

  const registrarFoco = useCallback(() => {
    setEstado((prev) => {
      const hoje = hojeISO()
      const historico = { ...prev.historico, [hoje]: (prev.historico[hoje] ?? 0) + 1 }
      const preset = prev.presets.find((p) => p.id === prev.presetAtivoId) ?? prev.presets[0]
      const historicoMin = {
        ...prev.historicoMin,
        [hoje]: (prev.historicoMin[hoje] ?? 0) + preset.foco,
      }
      const alvoId =
        prev.tarefas.find((t) => t.id === tarefaAtivaId && !t.concluida)?.id ??
        prev.tarefas.find((t) => !t.concluida)?.id
      const tarefas = alvoId
        ? prev.tarefas.map((t) => {
            if (t.id !== alvoId) return t
            const feitas = t.feitas + 1
            return { ...t, feitas, concluida: feitas >= t.estimadas }
          })
        : prev.tarefas
      return { ...prev, historico, historicoMin, tarefas }
    })
  }, [tarefaAtivaId])

  const timer = usePomodoro({
    preset: presetAtivo,
    som: estado.ajustes.som,
    notificacoes: estado.ajustes.notificacoes,
    autoIniciar: estado.ajustes.autoIniciar,
    onFocoConcluido: registrarFoco,
  })

  // modo silencioso: a sala inteira escurece enquanto uma rodada de foco corre
  const quieto = estado.ajustes.modoSilencioso && timer.ativo && timer.fase === 'foco'

  const atualizarPreset = useCallback((preset: Preset) => {
    setEstado((prev) => ({
      ...prev,
      presets: prev.presets.map((p) => (p.id === preset.id ? preset : p)),
    }))
  }, [])

  const selecionarPreset = useCallback((id: string) => {
    setEstado((prev) => ({ ...prev, presetAtivoId: id }))
  }, [])

  const criarPreset = useCallback(() => {
    setEstado((prev) => {
      const novo: Preset = {
        id: `preset-${Date.now()}`,
        nome: 'Nova rodada',
        foco: 25,
        pausaCurta: 10,
        pausaLonga: 15,
        rodadas: 4,
      }
      return { ...prev, presets: [...prev.presets, novo], presetAtivoId: novo.id }
    })
  }, [])

  const removerPreset = useCallback((id: string) => {
    setEstado((prev) => {
      const presets = prev.presets.filter((p) => p.id !== id)
      if (presets.length === 0) return prev
      return {
        ...prev,
        presets,
        presetAtivoId:
          prev.presetAtivoId === id ? presets[0].id : prev.presetAtivoId,
      }
    })
  }, [])

  const setTarefas = useCallback((tarefas: Tarefa[]) => {
    setEstado((prev) => ({ ...prev, tarefas }))
  }, [])

  const setAjustes = useCallback((ajustes: Ajustes) => {
    setEstado((prev) => ({ ...prev, ajustes }))
  }, [])

  const zerarHistorico = useCallback(() => {
    setEstado((prev) => ({ ...prev, historico: {}, historicoMin: {} }))
  }, [])

  const hoje = hojeISO()
  const rodadasHoje = estado.historico[hoje] ?? 0
  const minutosHoje = estado.historicoMin[hoje] ?? 0

  return (
    <div
      className="flex min-h-screen flex-col gap-4 p-4 transition-colors duration-500 md:flex-row"
      style={{
        background: quieto
          ? 'radial-gradient(1100px 620px at 50% 12%, #17131f 0%, var(--color-gray-950) 62%)'
          : 'radial-gradient(1200px 700px at 22% -8%, var(--color-violet-50) 0%, rgba(255,255,255,0) 58%), var(--color-gray-25)',
      }}
    >
      {/* ===== Sidebar ===== */}
      <aside
        className={`flex shrink-0 flex-col gap-8 rounded-[32px] border p-6 md:w-[238px] ${
          quieto
            ? 'border-white/[0.14] bg-white/[0.045] backdrop-blur-lg'
            : 'border-gray-200 bg-white shadow-s'
        }`}
      >
        <button
          onClick={onVoltar}
          title="Voltar para o site"
          className="flex cursor-pointer items-center gap-3 p-2 text-left"
        >
          <span
            className={`h-[26px] w-[26px] shrink-0 -rotate-45 rounded-full border-[3px] ${
              quieto ? 'border-white' : 'border-violet-600'
            }`}
            style={{ borderTopColor: 'transparent' }}
          />
          <span
            className={`display text-[17px] font-semibold tracking-tight ${
              quieto ? 'text-white' : 'text-gray-950'
            }`}
          >
            focus
          </span>
        </button>

        <nav className="grid gap-1">
          {ABAS.map((a) => {
            const ativa = aba === a.id
            return (
              <button
                key={a.id}
                onClick={() => setAba(a.id)}
                className={`flex h-[46px] cursor-pointer items-center gap-3 rounded-full px-4 text-[15px] font-medium transition-colors duration-150 ${
                  ativa
                    ? quieto ? 'bg-white/[0.12] text-white' : 'bg-gray-950 text-white'
                    : quieto
                      ? 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-950'
                }`}
              >
                <span aria-hidden="true" className={`w-[18px] text-[15px] ${ativa ? '' : 'opacity-70'}`}>
                  {a.glyph}
                </span>
                {a.label}
              </button>
            )
          })}
        </nav>

        <div
          className={`mt-auto flex items-center gap-4 rounded-[22px] p-5 ${
            quieto ? 'bg-white/[0.06]' : 'bg-gray-100'
          }`}
        >
          <MiniRing valor={rodadasHoje} meta={estado.ajustes.metaDiaria} inverso={quieto} />
          <div className="min-w-0">
            <div
              className={`digits text-[17px] font-semibold ${
                quieto ? 'text-white' : 'text-gray-950'
              }`}
            >
              {rodadasHoje} / {estado.ajustes.metaDiaria}
            </div>
            <div className={`mt-0.5 text-xs ${quieto ? 'text-white/70' : 'text-gray-500'}`}>
              hoje · {formatarHoras(minutosHoje)}
            </div>
          </div>
        </div>
      </aside>

      {/* ===== Conteúdo ===== */}
      <main className="min-w-0 flex-1">
        {aba === 'timer' && (
          <TimerView
            timer={timer}
            preset={presetAtivo}
            tarefas={estado.tarefas}
            tarefaAtiva={tarefaAtiva}
            onEscolherTarefa={setTarefaAtivaId}
            quieto={quieto}
          />
        )}
        {aba === 'fila' && (
          <QueueView
            tarefas={estado.tarefas}
            setTarefas={setTarefas}
            tarefaAtivaId={tarefaAtiva?.id ?? null}
            onEscolherTarefa={setTarefaAtivaId}
          />
        )}
        {aba === 'estatisticas' && (
          <StatsView
            historico={estado.historico}
            historicoMin={estado.historicoMin}
            tarefas={estado.tarefas}
          />
        )}
        {aba === 'ajustes' && (
          <SettingsView
            presets={estado.presets}
            presetAtivoId={estado.presetAtivoId}
            ajustes={estado.ajustes}
            onSelecionar={selecionarPreset}
            onAtualizar={atualizarPreset}
            onCriar={criarPreset}
            onRemover={removerPreset}
            setAjustes={setAjustes}
            onZerarHistorico={zerarHistorico}
          />
        )}
      </main>
    </div>
  )
}
