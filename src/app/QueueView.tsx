import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Tarefa } from '../lib/types'
import { TaskRow } from '../components/TaskRow'
import { Badge } from '../components/Badge'
import { Botao } from '../components/Button'

interface QueueViewProps {
  tarefas: Tarefa[]
  setTarefas: (tarefas: Tarefa[]) => void
  tarefaAtivaId: string | null
  onEscolherTarefa: (id: string) => void
}

const CAMPO =
  'h-12 w-full rounded-[10px] border border-gray-200 bg-white px-4 text-[15px] text-gray-950 outline-none transition-colors duration-150 placeholder:text-gray-400 focus:border-violet-500 focus:shadow-[0_0_0_3px_var(--color-violet-50)]'

export function QueueView({ tarefas, setTarefas, tarefaAtivaId, onEscolherTarefa }: QueueViewProps) {
  const [titulo, setTitulo] = useState('')
  const [materia, setMateria] = useState('')
  const [estimadas, setEstimadas] = useState(4)

  const abertas = tarefas.filter((t) => !t.concluida)
  const concluidas = tarefas.filter((t) => t.concluida)
  const planejadas = abertas.reduce((s, t) => s + t.estimadas, 0)
  const horas = Math.round((planejadas * 25) / 60 * 10) / 10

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
  }

  const alternar = (id: string) => {
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  return (
    <div className="min-h-[620px] rounded-[32px] border border-gray-200 bg-white p-10 shadow-s">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="display text-[30px] font-semibold tracking-tight text-gray-950">
            Fila de estudo
          </h1>
          <p className="mt-2 max-w-[56ch] text-[15px] text-gray-500">
            Estime cada tarefa em rodadas antes de sentar —{' '}
            {planejadas > 0 ? `${planejadas} planejadas para hoje (${horas}h).` : 'a próxima está sempre no topo.'}
          </p>
        </div>
        <Badge tom="accent">{abertas.length} abertas</Badge>
      </div>

      {/* nova tarefa */}
      <form
        onSubmit={adicionar}
        className="mt-8 rounded-[22px] bg-gray-100 p-6"
      >
        <div className="grid items-end gap-4 lg:grid-cols-[2fr_1.2fr_0.7fr_auto]">
          <label>
            <span className="mb-2 block text-[13.5px] font-medium text-gray-700">
              No que você vai trabalhar?
            </span>
            <input
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ler Cap. 4 — Cinética"
              className={CAMPO}
            />
          </label>
          <label>
            <span className="mb-2 block text-[13.5px] font-medium text-gray-700">Matéria</span>
            <input
              value={materia}
              onChange={(e) => setMateria(e.target.value)}
              placeholder="Físico-Química"
              className={CAMPO}
            />
          </label>
          <label>
            <span className="mb-2 block text-[13.5px] font-medium text-gray-700">Rodadas</span>
            <select
              value={estimadas}
              onChange={(e) => setEstimadas(Number(e.target.value))}
              className={`${CAMPO} cursor-pointer`}
            >
              {[1, 2, 3, 4, 6, 8].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <Botao type="submit" className="h-12">
            Adicionar tarefa
          </Botao>
        </div>
      </form>

      {/* abertas */}
      <div className="mt-8 grid gap-2">
        {abertas.length === 0 && (
          <div className="rounded-[22px] border border-dashed border-gray-300 p-10 text-center text-[15px] text-gray-500">
            Fila vazia. Monte o bloco de hoje antes de apertar start.
          </div>
        )}
        {abertas.map((t) => (
          <TaskRow
            key={t.id}
            titulo={t.titulo}
            materia={t.materia}
            feitas={t.feitas}
            estimadas={t.estimadas}
            ativa={t.id === tarefaAtivaId}
            onSelect={() => onEscolherTarefa(t.id)}
            onToggle={() => alternar(t.id)}
          />
        ))}
      </div>

      {/* concluídas */}
      {concluidas.length > 0 && (
        <>
          <div className="eyebrow mb-4 mt-10 text-gray-500">
            Concluídas · {concluidas.length}
          </div>
          <div className="grid gap-2">
            {concluidas.map((t) => (
              <TaskRow
                key={t.id}
                titulo={t.titulo}
                materia={t.materia}
                feitas={t.feitas}
                estimadas={t.estimadas}
                concluida
                onToggle={() => alternar(t.id)}
              />
            ))}
          </div>
        </>
      )}

      <p className="eyebrow mt-10 text-center text-gray-400">
        Se te interromperem, a rodada não conta — é a regra inteira
      </p>
    </div>
  )
}
