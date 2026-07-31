import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Tarefa } from '../lib/types'
import { Dots } from '../components/Dots'

interface QueueViewProps {
  tarefas: Tarefa[]
  setTarefas: (tarefas: Tarefa[]) => void
}

export function QueueView({ tarefas, setTarefas }: QueueViewProps) {
  const [titulo, setTitulo] = useState('')
  const [materia, setMateria] = useState('')
  const [estimadas, setEstimadas] = useState(2)

  const pendentes = tarefas.filter((t) => !t.concluida)
  const concluidas = tarefas.filter((t) => t.concluida)

  const adicionar = (e: FormEvent) => {
    e.preventDefault()
    const nome = titulo.trim()
    if (!nome) return
    const nova: Tarefa = {
      id: `tarefa-${Date.now()}`,
      titulo: nome,
      materia: materia.trim(),
      estimadas,
      feitas: 0,
      concluida: false,
    }
    setTarefas([...tarefas, nova])
    setTitulo('')
    setMateria('')
    setEstimadas(2)
  }

  const mover = (id: string, direcao: -1 | 1) => {
    const i = pendentes.findIndex((t) => t.id === id)
    const j = i + direcao
    if (i < 0 || j < 0 || j >= pendentes.length) return
    const proximas = [...pendentes]
    ;[proximas[i], proximas[j]] = [proximas[j], proximas[i]]
    setTarefas([...proximas, ...concluidas])
  }

  const remover = (id: string) => {
    setTarefas(tarefas.filter((t) => t.id !== id))
  }

  const concluir = (id: string) => {
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, concluida: true } : t)))
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="eyebrow text-mute">Uma tarefa por rodada</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Fila de estudo</h1>
      <p className="mt-3 max-w-xl text-pretty leading-relaxed text-mute">
        Estime cada tarefa em rodadas antes de sentar. Durante o foco não existe
        escolha a fazer — a próxima já está no topo da lista.
      </p>

      {/* nova tarefa */}
      <form
        onSubmit={adicionar}
        className="mt-10 grid gap-3 rounded-lg border border-line bg-card p-5 sm:grid-cols-[2fr_1.5fr_auto_auto]"
      >
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Tarefa — ex.: Ler Cap. 4"
          className="rounded border border-line bg-paper px-3 py-2.5 text-sm outline-none transition-colors focus:border-ink"
        />
        <input
          value={materia}
          onChange={(e) => setMateria(e.target.value)}
          placeholder="Matéria (opcional)"
          className="rounded border border-line bg-paper px-3 py-2.5 text-sm outline-none transition-colors focus:border-ink"
        />
        <select
          value={estimadas}
          onChange={(e) => setEstimadas(Number(e.target.value))}
          title="Rodadas estimadas"
          className="rounded border border-line bg-paper px-3 py-2.5 text-sm outline-none transition-colors focus:border-ink"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n}>
              {n} rodada{n > 1 ? 's' : ''}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/85"
        >
          Adicionar
        </button>
      </form>

      {/* pendentes */}
      {pendentes.length > 0 ? (
        <div className="mt-8 divide-y divide-line rounded-lg border border-line bg-card">
          {pendentes.map((t, i) => (
            <div key={t.id} className="flex items-center gap-4 p-5">
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  i === 0 ? 'bg-ink' : 'border border-ink/30'
                }`}
                title={i === 0 ? 'Próxima rodada' : 'Na fila'}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{t.titulo}</p>
                {t.materia && <p className="text-sm text-mute">{t.materia}</p>}
              </div>
              <Dots total={t.estimadas} feitas={t.feitas} />
              <span className="digits w-10 text-right text-sm text-mute">
                {t.feitas}/{t.estimadas}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => mover(t.id, -1)}
                  title="Subir na fila"
                  className="rounded px-2 py-1 text-sm text-mute transition-colors hover:bg-paper hover:text-ink"
                >
                  ↑
                </button>
                <button
                  onClick={() => mover(t.id, 1)}
                  title="Descer na fila"
                  className="rounded px-2 py-1 text-sm text-mute transition-colors hover:bg-paper hover:text-ink"
                >
                  ↓
                </button>
                <button
                  onClick={() => concluir(t.id)}
                  title="Marcar como concluída"
                  className="rounded px-2 py-1 text-sm text-mute transition-colors hover:bg-paper hover:text-ink"
                >
                  ✓
                </button>
                <button
                  onClick={() => remover(t.id)}
                  title="Remover da fila"
                  className="rounded px-2 py-1 text-sm text-mute transition-colors hover:bg-paper hover:text-ink"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-lg border border-dashed border-ink/20 p-10 text-center text-sm text-mute">
          Fila vazia. Monte o bloco de hoje antes de apertar start.
        </div>
      )}

      {/* concluídas */}
      {concluidas.length > 0 && (
        <div className="mt-10">
          <p className="eyebrow text-faint">Concluídas</p>
          <div className="mt-3 divide-y divide-line rounded-lg border border-line bg-card opacity-60">
            {concluidas.map((t) => (
              <div key={t.id} className="flex items-center gap-4 p-4">
                <span className="text-sm">✓</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium line-through">{t.titulo}</p>
                </div>
                <span className="digits text-sm text-mute">
                  {t.feitas}/{t.estimadas}
                </span>
                <button
                  onClick={() => remover(t.id)}
                  title="Remover"
                  className="rounded px-2 py-1 text-sm text-mute transition-colors hover:text-ink"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="eyebrow mt-10 text-center text-faint">
        Se te interromperem, a rodada não conta — é a regra inteira
      </p>
    </div>
  )
}
