import { useState } from 'react'
import type { Tarefa } from '../lib/types'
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

const SUBJECTS = ['Physical Chemistry', 'Linear Algebra', 'Biology II', 'History of Science']

export function QueueView({ tarefas, setTarefas, tarefaAtivaId, onEscolherTarefa }: QueueViewProps) {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('Physical Chemistry')
  const [target, setTarget] = useState('4')

  const open = tarefas.filter((t) => !t.concluida)
  const done = tarefas.filter((t) => t.concluida)
  const planned = tarefas.reduce((s, t) => s + t.estimadas, 0)

  const add = () => {
    if (!title.trim()) return
    const nova: Tarefa = {
      id: `task-${Date.now()}`,
      titulo: title.trim(),
      materia: subject,
      estimadas: Number(target),
      feitas: 0,
      concluida: false,
    }
    setTarefas([...tarefas, nova])
    setTitle('')
  }

  const toggle = (id: string) => {
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  return (
    <div className="min-h-[620px] rounded-[32px] border border-gray-200 bg-white p-10 shadow-s">
      <SectionHeading
        titulo="Study queue"
        descricao={`Estimate each task in pomodoros before you start — ${planned} planned for today (${Math.round((planned * 25) / 60 * 10) / 10}h).`}
        acoes={<Badge tom="accent">{open.length} open</Badge>}
      />

      <div className="mb-8 rounded-[22px] bg-gray-100 p-6">
        <div className="grid items-end gap-4 lg:grid-cols-[2fr_1.2fr_0.7fr_auto]">
          <InputDS
            rotulo="What are you working on?"
            placeholder="Read Ch. 4 — Kinetics"
            valor={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <SelectDS
            rotulo="Subject"
            valor={subject}
            onChange={(e) => setSubject(e.target.value)}
            opcoes={SUBJECTS}
          />
          <SelectDS
            rotulo="Pomodoros"
            valor={target}
            onChange={(e) => setTarget(e.target.value)}
            opcoes={['1', '2', '3', '4', '6', '8']}
          />
          <Botao onClick={add} className="h-12">
            Add task
          </Botao>
        </div>
      </div>

      <div className="grid gap-2">
        {open.map((t) => (
          <TaskRow
            key={t.id}
            titulo={t.titulo}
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
          <div className="eyebrow mb-4 mt-10 text-gray-500">Completed · {done.length}</div>
          <div className="grid gap-2">
            {done.map((t) => (
              <TaskRow
                key={t.id}
                titulo={t.titulo}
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
