import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FocusState, Preset, Tarefa, Ajustes } from '../lib/types'
import { carregarEstado, salvarEstado } from '../lib/storage'
import { hojeISO } from '../lib/time'
import { TimerView } from './TimerView'
import { QueueView } from './QueueView'
import { StatsView } from './StatsView'
import { SettingsView } from './SettingsView'

type Aba = 'timer' | 'fila' | 'estatisticas' | 'ajustes'

const ABAS: { id: Aba; label: string }[] = [
  { id: 'timer', label: 'Timer' },
  { id: 'fila', label: 'Fila' },
  { id: 'estatisticas', label: 'Estatísticas' },
  { id: 'ajustes', label: 'Ajustes' },
]

interface FocusAppProps {
  onVoltar: () => void
}

export function FocusApp({ onVoltar }: FocusAppProps) {
  const [estado, setEstado] = useState<FocusState>(carregarEstado)
  const [aba, setAba] = useState<Aba>('timer')

  useEffect(() => {
    salvarEstado(estado)
  }, [estado])

  const presetAtivo = useMemo(
    () =>
      estado.presets.find((p) => p.id === estado.presetAtivoId) ?? estado.presets[0],
    [estado.presets, estado.presetAtivoId],
  )

  const tarefaAtual = useMemo(
    () => estado.tarefas.find((t) => !t.concluida) ?? null,
    [estado.tarefas],
  )

  const registrarFoco = useCallback(() => {
    setEstado((prev) => {
      const hoje = hojeISO()
      const historico = { ...prev.historico, [hoje]: (prev.historico[hoje] ?? 0) + 1 }
      const atual = prev.tarefas.find((t) => !t.concluida)
      const tarefas = atual
        ? prev.tarefas.map((t) => {
            if (t.id !== atual.id) return t
            const feitas = t.feitas + 1
            return { ...t, feitas, concluida: feitas >= t.estimadas }
          })
        : prev.tarefas
      return { ...prev, historico, tarefas }
    })
  }, [])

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
    setEstado((prev) => ({ ...prev, historico: {} }))
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="sticky top-0 z-40 border-b border-line bg-card">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <button
            onClick={onVoltar}
            className="text-lg font-bold tracking-tight transition-opacity hover:opacity-60"
            title="Voltar para o início"
          >
            focus
          </button>
          <nav className="flex items-center gap-1">
            {ABAS.map((a) => (
              <button
                key={a.id}
                onClick={() => setAba(a.id)}
                className={`eyebrow rounded px-3 py-2 transition-colors ${
                  aba === a.id
                    ? 'bg-ink text-white'
                    : 'text-mute hover:bg-paper hover:text-ink'
                }`}
              >
                {a.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {aba === 'timer' && (
          <TimerView
            preset={presetAtivo}
            ajustes={estado.ajustes}
            tarefaAtual={tarefaAtual}
            onFocoConcluido={registrarFoco}
            onRenomearPreset={(nome) => atualizarPreset({ ...presetAtivo, nome })}
            onIrParaFila={() => setAba('fila')}
          />
        )}
        {aba === 'fila' && (
          <QueueView tarefas={estado.tarefas} setTarefas={setTarefas} />
        )}
        {aba === 'estatisticas' && <StatsView historico={estado.historico} />}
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
