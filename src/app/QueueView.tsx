import { useState } from 'react'
import type { Tarefa, AreaFoco } from '../lib/types'
import { TaskRow } from '../components/TaskRow'
import { Badge } from '../components/Badge'
import { Botao } from '../components/Button'
import { InputDS, SelectDS } from '../components/Forms'
import { SectionHeading } from '../components/SectionHeading'

interface QueueViewProps {
  tarefas: Tarefa[]
  setTarefas: (tarefas: Tarefa[]) => void
  tarefaAtivaId: string | null
  onEscolherTarefa: (id: string) => void
}

const AREAS: { rotulo: string; valor: AreaFoco }[] = [
  { rotulo: 'Estudo', valor: 'estudo' },
  { rotulo: 'Dev', valor: 'dev' },
  { rotulo: 'Físico', valor: 'fisico' },
  { rotulo: 'Xadrez', valor: 'xadrez' },
]

export function QueueView({ tarefas, setTarefas, tarefaAtivaId, onEscolherTarefa }: QueueViewProps) {
  const [title, setTitle] = useState('')
  const [area, setArea] = useState<string>('Estudo')
  const [subject, setSubject] = useState('')
  const [target, setTarget] = useState('4')

  const open = tarefas.filter((t) => !t.concluida)
  const done = tarefas.filter((t) => t.concluida)
  const planned = tarefas.reduce((s, t) => s + t.estimadas, 0)

  const add = () => {
    if (!title.trim()) return
    const matchedArea = AREAS.find((a) => a.rotulo === area)?.valor ?? 'estudo'
    const nova: Tarefa = {
      id: `task-${Date.now()}`,
      titulo: title.trim(),
      categoria: matchedArea,
      materia: subject.trim() || undefined,
      estimadas: Number(target),
      feitas: 0,
      concluida: false,
    }
    setTarefas([...tarefas, nova])
    setTitle('')
    setSubject('')
  }

  const toggle = (id: string) => {
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  return (
    <div className="min-h-[620px] rounded-[32px] border border-gray-200 bg-white p-10 shadow-s">
      <SectionHeading
        titulo="Fila de Tarefas"
        descricao={`Estime cada tarefa em pomodoros antes de começar — ${planned} planejados para hoje (${Math.round((planned * 25) / 60 * 10) / 10}h).`}
        acoes={<Badge tom="accent">{open.length} abertas</Badge>}
      />

      <div className="mb-8 rounded-[22px] bg-gray-100 p-6">
        <div className="grid items-end gap-4 lg:grid-cols-[1.8fr_1fr_1.2fr_0.6fr_auto]">
          <InputDS
            rotulo="O que você vai focar?"
            placeholder="Ex: Cap. 4 de Termodinâmica, Refatorar API..."
            valor={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <SelectDS
            rotulo="Área"
            valor={area}
            onChange={(e) => setArea(e.target.value)}
            opcoes={AREAS.map((a) => a.rotulo)}
          />
          <InputDS
            rotulo="Matéria / Tópico (opcional)"
            placeholder="Ex: Química, Frontend..."
            valor={subject}
            onChange={(e) => setSubject(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <SelectDS
            rotulo="Rodadas"
            valor={target}
            onChange={(e) => setTarget(e.target.value)}
            opcoes={['1', '2', '3', '4', '6', '8']}
          />
          <Botao onClick={add} className="h-12">
            Adicionar
          </Botao>
        </div>
      </div>

      <div className="grid gap-2">
        {open.map((t) => (
          <TaskRow
            key={t.id}
            titulo={t.titulo}
            categoria={t.categoria}
            materia={t.materia}
            feitas={t.feitas}
            estimadas={t.estimadas}
            ativa={t.id === tarefaAtivaId}
            onSelect={() => onEscolherTarefa(t.id)}
            onToggle={() => toggle(t.id)}
          />
        ))}
      </div>

      {done.length > 0 && (
        <>
          <div className="eyebrow mb-4 mt-10 text-gray-500">Concluídas · {done.length}</div>
          <div className="grid gap-2">
            {done.map((t) => (
              <TaskRow
                key={t.id}
                titulo={t.titulo}
                categoria={t.categoria}
                materia={t.materia}
                feitas={t.feitas}
                estimadas={t.estimadas}
                concluida
                onToggle={() => toggle(t.id)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
