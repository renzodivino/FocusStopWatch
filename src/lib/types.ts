export type FaseId = 'foco' | 'pausaCurta' | 'pausaLonga'

export interface Preset {
  id: string
  nome: string
  classico?: boolean
  foco: number
  pausaCurta: number
  pausaLonga: number
  rodadas: number
}

export type AreaFoco = 'estudo' | 'dev' | 'fisico' | 'xadrez'

export interface Tarefa {
  id: string
  titulo: string
  categoria?: AreaFoco
  materia?: string
  estimadas: number
  feitas: number
  concluida: boolean
}

export interface Ajustes {
  som: boolean
  notificacoes: boolean
  modoSilencioso: boolean
  autoIniciar: boolean
  metaDiaria: number
}

export interface FocusState {
  presets: Preset[]
  presetAtivoId: string
  tarefas: Tarefa[]
  historico: Record<string, number>
  historicoMin: Record<string, number>
  focosPulados: number
  ajustes: Ajustes
}

export const FASES: Record<FaseId, { label: string }> = {
  foco: { label: 'Focus' },
  pausaCurta: { label: 'Short break' },
  pausaLonga: { label: 'Long break' },
}

/** Mapeia a fase para o modo de sessão do design system. */
export const MODO_SESSAO: Record<FaseId, 'focus' | 'short' | 'long'> = {
  foco: 'focus',
  pausaCurta: 'short',
  pausaLonga: 'long',
}
