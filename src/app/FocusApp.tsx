import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FocusState, Preset, Tarefa, Ajustes } from '../lib/types'
import { carregarEstado, salvarEstado, formatarHoras } from '../lib/storage'
import { hojeISO } from '../lib/time'
import { usePomodoro } from '../hooks/usePomodoro'
import { TimerView } from './TimerView'
import { QueueView } from './QueueView'
import { StatsView } from './StatsView'
import { SettingsView } from './SettingsView'
import { supabase } from '../lib/supabase'
import { OnboardingModal } from '../components/OnboardingModal'

type Aba = 'Timer' | 'Tasks' | 'Stats' | 'Settings'

const NAV: { key: Aba; glyph: string }[] = [
  { key: 'Timer', glyph: '◷' },
  { key: 'Tasks', glyph: '☰' },
  { key: 'Stats', glyph: '▤' },
  { key: 'Settings', glyph: '⚙' },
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
  const [aba, setAba] = useState<Aba>(() => {
    return window.location.hash.includes('configuracoes') ? 'Settings' : 'Timer'
  })
  const [tarefaAtivaId, setTarefaAtivaId] = useState<string | null>(null)
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    return !localStorage.getItem('focus:onboarding_completed')
  })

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
    const preset = estado.presets.find((p) => p.id === estado.presetAtivoId) ?? estado.presets[0]
    const alvo =
      estado.tarefas.find((t) => t.id === tarefaAtivaId && !t.concluida) ??
      estado.tarefas.find((t) => !t.concluida)

    setEstado((prev) => {
      const hoje = hojeISO()
      const historico = { ...prev.historico, [hoje]: (prev.historico[hoje] ?? 0) + 1 }
      const historicoMin = {
        ...prev.historicoMin,
        [hoje]: (prev.historicoMin[hoje] ?? 0) + preset.foco,
      }
      const alvoId = alvo?.id
      const tarefas = alvoId
        ? prev.tarefas.map((t) => {
            if (t.id !== alvoId) return t
            const feitas = Math.min(t.estimadas, t.feitas + 1)
            return { ...t, feitas, concluida: feitas >= t.estimadas }
          })
        : prev.tarefas
      return { ...prev, historico, historicoMin, tarefas }
    })

    // Grava atividade no Supabase (aciona a trigger de pontuação)
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        const cat = alvo?.categoria || 'estudo'
        const tipo = cat === 'dev' ? 'dev' : cat === 'fisico' ? 'corrida' : cat === 'xadrez' ? 'xadrez' : 'estudo'
        supabase
          .from('activities')
          .insert({
            user_id: user.id,
            type: tipo,
            source: 'manual',
            value: preset.foco,
            metadata: {
              tarefa_id: alvo?.id ?? null,
              tarefa_titulo: alvo?.titulo ?? null,
              preset_id: preset.id,
              preset_nome: preset.nome,
            },
          })
          .then(({ error }) => {
            if (error) console.error('Erro ao registrar atividade no Supabase:', error)
          })
      }
    })
  }, [estado.presets, estado.presetAtivoId, estado.tarefas, tarefaAtivaId])

  const registrarPulo = useCallback(() => {
    setEstado((prev) => ({ ...prev, focosPulados: prev.focosPulados + 1 }))
  }, [])

  const timer = usePomodoro({
    preset: presetAtivo,
    som: estado.ajustes.som,
    notificacoes: estado.ajustes.notificacoes,
    autoIniciar: estado.ajustes.autoIniciar,
    onFocoConcluido: registrarFoco,
    onFocoPulado: registrarPulo,
  })

  // quiet mode: darkens the whole app while a focus session runs
  const focusMode = estado.ajustes.modoSilencioso && timer.ativo && timer.fase === 'foco'

  const atualizarPreset = useCallback((preset: Preset) => {
    setEstado((prev) => ({
      ...prev,
      presets: prev.presets.map((p) => (p.id === preset.id ? preset : p)),
    }))
  }, [])

  const setTarefas = useCallback((tarefas: Tarefa[]) => {
    setEstado((prev) => ({ ...prev, tarefas }))
  }, [])

  const setAjustes = useCallback((ajustes: Ajustes) => {
    setEstado((prev) => ({ ...prev, ajustes }))
  }, [])

  const hoje = hojeISO()
  const rodadasHoje = estado.historico[hoje] ?? 0
  const minutosHoje = estado.historicoMin[hoje] ?? 0

  return (
    <div
      className="flex min-h-screen flex-col gap-4 p-4 transition-colors duration-500 md:flex-row"
      style={{
        background: focusMode
          ? 'radial-gradient(1100px 620px at 50% 12%, #17131f 0%, var(--color-gray-950) 62%)'
          : 'radial-gradient(1200px 700px at 22% -8%, var(--color-violet-50) 0%, rgba(255,255,255,0) 58%), var(--color-gray-25)',
      }}
    >
      {/* ===== Sidebar ===== */}
      <aside
        className={`flex shrink-0 flex-col gap-8 rounded-[32px] border p-6 md:w-[238px] ${
          focusMode
            ? 'border-white/[0.14] bg-white/[0.045] backdrop-blur-lg'
            : 'border-gray-200 bg-white shadow-s'
        }`}
      >
        <button
          onClick={onVoltar}
          title="Back to the site"
          className="flex cursor-pointer items-center gap-[11px] p-2 text-left"
        >
          <span
            className={`h-[26px] w-[26px] shrink-0 -rotate-45 rounded-full border-[3px] ${
              focusMode ? 'border-white' : 'border-violet-600'
            }`}
            style={{ borderTopColor: 'transparent' }}
          />
          <span
            className={`display text-[17px] font-semibold leading-none tracking-[-0.035em] ${
              focusMode ? 'text-white' : 'text-gray-950'
            }`}
          >
            focus
          </span>
        </button>

        <nav className="grid gap-[3px]">
          {NAV.map((n) => {
            const active = aba === n.key
            return (
              <button
                key={n.key}
                onClick={() => setAba(n.key)}
                className={`flex h-[46px] cursor-pointer items-center gap-3 rounded-full px-4 text-[15px] font-medium transition-colors duration-150 ${
                  active
                    ? focusMode ? 'bg-white/[0.12] text-white' : 'bg-gray-950 text-white'
                    : focusMode
                      ? 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-950'
                }`}
              >
                <span aria-hidden="true" className={`w-[18px] text-[15px] ${active ? '' : 'opacity-70'}`}>
                  {n.glyph}
                </span>
                {n.key}
              </button>
            )
          })}
        </nav>

        <div
          className={`mt-auto flex items-center gap-4 rounded-[22px] p-5 ${
            focusMode ? 'bg-white/[0.06]' : 'bg-gray-100'
          }`}
        >
          <MiniRing valor={rodadasHoje} meta={estado.ajustes.metaDiaria} inverso={focusMode} />
          <div className="min-w-0">
            <div
              className={`digits text-[17px] font-semibold leading-[1.1] ${
                focusMode ? 'text-white' : 'text-gray-950'
              }`}
            >
              {rodadasHoje} / {estado.ajustes.metaDiaria}
            </div>
            <div className={`mt-0.5 text-xs ${focusMode ? 'text-white/70' : 'text-gray-500'}`}>
              today · {formatarHoras(minutosHoje)}
            </div>
          </div>
        </div>
      </aside>

      {/* ===== Content ===== */}
      <main className="min-w-0 flex-1">
        {aba === 'Timer' && (
          <TimerView
            timer={timer}
            preset={presetAtivo}
            tarefas={estado.tarefas}
            tarefaAtiva={tarefaAtiva}
            onEscolherTarefa={setTarefaAtivaId}
            focusMode={focusMode}
          />
        )}
        {aba === 'Tasks' && (
          <QueueView
            tarefas={estado.tarefas}
            setTarefas={setTarefas}
            tarefaAtivaId={tarefaAtiva?.id ?? null}
            onEscolherTarefa={setTarefaAtivaId}
          />
        )}
        {aba === 'Stats' && (
          <StatsView
            historico={estado.historico}
            historicoMin={estado.historicoMin}
            focosPulados={estado.focosPulados}
            tarefas={estado.tarefas}
          />
        )}
        {aba === 'Settings' && (
          <SettingsView
            preset={presetAtivo}
            ajustes={estado.ajustes}
            onAtualizar={atualizarPreset}
            setAjustes={setAjustes}
          />
        )}
      </main>

      {showOnboarding && (
        <OnboardingModal onConcluir={() => setShowOnboarding(false)} />
      )}
    </div>
  )
}
