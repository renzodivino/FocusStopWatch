import { useState } from 'react'
import type { Ajustes, FaseId, Preset, Tarefa } from '../lib/types'
import { FASES } from '../lib/types'
import { formatarTempo } from '../lib/time'
import { usePomodoro } from '../hooks/usePomodoro'
import { Ring } from '../components/Ring'
import { Dots } from '../components/Dots'

interface TimerViewProps {
  preset: Preset
  ajustes: Ajustes
  tarefaAtual: Tarefa | null
  onFocoConcluido: () => void
  onRenomearPreset: (nome: string) => void
  onIrParaFila: () => void
}

const ORDEM_FASES: FaseId[] = ['foco', 'pausaCurta', 'pausaLonga']

export function TimerView({
  preset,
  ajustes,
  tarefaAtual,
  onFocoConcluido,
  onRenomearPreset,
  onIrParaFila,
}: TimerViewProps) {
  const {
    fase,
    restante,
    ativo,
    progresso,
    rodadaAtual,
    totalRodadas,
    iniciar,
    pausar,
    resetar,
    pular,
    selecionarFase,
  } = usePomodoro({
    preset,
    som: ajustes.som,
    notificacoes: ajustes.notificacoes,
    onFocoConcluido,
  })

  const [editandoNome, setEditandoNome] = useState(false)
  const [nomeRascunho, setNomeRascunho] = useState(preset.nome)

  // modo silencioso: a sala escurece assim que a rodada de foco começa
  const escuro = ajustes.modoSilencioso && ativo && fase === 'foco'

  const confirmarNome = () => {
    const nome = nomeRascunho.trim()
    if (nome) onRenomearPreset(nome)
    setEditandoNome(false)
  }

  return (
    <div
      className={`flex min-h-[calc(100vh-3.5rem)] flex-col items-center px-6 py-12 transition-colors duration-700 ${
        escuro ? 'bg-ink' : 'bg-paper'
      }`}
    >
      {/* seletor de fase */}
      <div
        className={`flex gap-1 rounded-full border p-1 transition-all duration-700 ${
          escuro ? 'border-ink-line opacity-0 hover:opacity-100' : 'border-line bg-card'
        }`}
      >
        {ORDEM_FASES.map((f) => (
          <button
            key={f}
            onClick={() => selecionarFase(f)}
            className={`eyebrow rounded-full px-4 py-2 transition-colors ${
              fase === f
                ? escuro ? 'bg-white text-ink' : 'bg-ink text-white'
                : escuro ? 'text-white/50 hover:text-white' : 'text-mute hover:text-ink'
            }`}
          >
            {FASES[f].label}
          </button>
        ))}
      </div>

      {/* nome da rodada — clique para editar */}
      <div className="mt-10">
        {editandoNome ? (
          <input
            autoFocus
            value={nomeRascunho}
            onChange={(e) => setNomeRascunho(e.target.value)}
            onBlur={confirmarNome}
            onKeyDown={(e) => {
              if (e.key === 'Enter') confirmarNome()
              if (e.key === 'Escape') setEditandoNome(false)
            }}
            className={`eyebrow border-b bg-transparent pb-1 text-center outline-none ${
              escuro ? 'border-white/40 text-white' : 'border-ink/40 text-ink'
            }`}
          />
        ) : (
          <button
            onClick={() => {
              setNomeRascunho(preset.nome)
              setEditandoNome(true)
            }}
            title="Clique no nome para editar"
            className={`eyebrow border-b border-transparent pb-1 transition-colors ${
              escuro
                ? 'text-white/45 hover:border-white/40 hover:text-white'
                : 'text-mute hover:border-ink/40 hover:text-ink'
            }`}
          >
            {preset.nome}
          </button>
        )}
      </div>

      {/* o anel */}
      <div className="mt-8">
        <Ring
          size={320}
          stroke={8}
          progresso={progresso}
          trilha={escuro ? 'stroke-white/10' : 'stroke-ink/10'}
          preenchimento={escuro ? 'stroke-white' : 'stroke-ink'}
        >
          <span className={`digits text-7xl font-medium ${escuro ? 'text-white' : 'text-ink'}`}>
            {formatarTempo(restante)}
          </span>
          <span className={`eyebrow mt-3 ${escuro ? 'text-white/40' : 'text-faint'}`}>
            Rodada {rodadaAtual} de {totalRodadas}
          </span>
        </Ring>
      </div>

      {/* controles */}
      <div className="mt-10 flex items-center gap-3">
        {!ativo ? (
          <button
            onClick={iniciar}
            className={`rounded px-8 py-3 text-sm font-semibold transition-colors ${
              escuro ? 'bg-white text-ink hover:bg-white/85' : 'bg-ink text-white hover:bg-ink/85'
            }`}
          >
            Iniciar
          </button>
        ) : (
          <button
            onClick={pausar}
            className={`rounded px-8 py-3 text-sm font-semibold transition-colors ${
              escuro ? 'bg-white text-ink hover:bg-white/85' : 'bg-ink text-white hover:bg-ink/85'
            }`}
          >
            Pausar
          </button>
        )}
        <button
          onClick={resetar}
          className={`rounded border px-6 py-3 text-sm font-medium transition-colors ${
            escuro
              ? 'border-white/25 text-white/70 hover:border-white/60 hover:text-white'
              : 'border-ink/25 text-mute hover:border-ink hover:text-ink'
          }`}
        >
          Resetar
        </button>
        <button
          onClick={pular}
          className={`rounded border px-6 py-3 text-sm font-medium transition-colors ${
            escuro
              ? 'border-white/25 text-white/70 hover:border-white/60 hover:text-white'
              : 'border-ink/25 text-mute hover:border-ink hover:text-ink'
          }`}
        >
          Pular
        </button>
      </div>

      {/* tarefa da rodada */}
      <div className="mt-12 w-full max-w-md">
        {tarefaAtual ? (
          <div
            className={`flex items-center gap-4 rounded-lg border p-5 transition-colors duration-700 ${
              escuro ? 'border-ink-line bg-ink-soft' : 'border-line bg-card'
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className={`eyebrow ${escuro ? 'text-white/40' : 'text-faint'}`}>Agora</p>
              <p className={`mt-1 truncate font-medium ${escuro ? 'text-white' : 'text-ink'}`}>
                {tarefaAtual.titulo}
              </p>
              {tarefaAtual.materia && (
                <p className={`text-sm ${escuro ? 'text-white/50' : 'text-mute'}`}>
                  {tarefaAtual.materia}
                </p>
              )}
            </div>
            <Dots total={tarefaAtual.estimadas} feitas={tarefaAtual.feitas} escuro={escuro} />
          </div>
        ) : (
          <button
            onClick={onIrParaFila}
            className={`w-full rounded-lg border border-dashed p-5 text-sm transition-colors ${
              escuro
                ? 'border-white/20 text-white/50 hover:border-white/50 hover:text-white'
                : 'border-ink/20 text-mute hover:border-ink/50 hover:text-ink'
            }`}
          >
            Fila vazia — planeje as rodadas antes de sentar
          </button>
        )}
        <p className={`eyebrow mt-6 text-center ${escuro ? 'text-white/25' : 'text-faint'}`}>
          Se te interromperem, a rodada não conta
        </p>
      </div>
    </div>
  )
}
