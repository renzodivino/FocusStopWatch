import type { FocusState } from './types'
import { hojeISO } from './time'

const CHAVE = 'focus:v1'

export const ESTADO_INICIAL: FocusState = {
  presets: [
    {
      id: 'classico',
      nome: 'Primeira rodada',
      classico: true,
      foco: 25,
      pausaCurta: 10,
      pausaLonga: 15,
      rodadas: 4,
    },
  ],
  presetAtivoId: 'classico',
  tarefas: [],
  historico: {},
  ajustes: {
    som: true,
    notificacoes: true,
    modoSilencioso: true,
  },
}

export function carregarEstado(): FocusState {
  try {
    const bruto = localStorage.getItem(CHAVE)
    if (!bruto) return ESTADO_INICIAL
    const salvo = JSON.parse(bruto) as Partial<FocusState>
    return {
      ...ESTADO_INICIAL,
      ...salvo,
      ajustes: { ...ESTADO_INICIAL.ajustes, ...salvo.ajustes },
      presets: salvo.presets?.length ? salvo.presets : ESTADO_INICIAL.presets,
    }
  } catch {
    return ESTADO_INICIAL
  }
}

export function salvarEstado(estado: FocusState): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado))
  } catch {
    // sem storage disponível, o app segue funcionando em memória
  }
}

export function totalRodadas(historico: Record<string, number>): number {
  return Object.values(historico).reduce((soma, n) => soma + n, 0)
}

export function diasSeguidos(historico: Record<string, number>): number {
  let dias = 0
  const cursor = new Date()
  // o dia de hoje só entra se já tiver rodada; sem rodada hoje, a sequência
  // continua valendo a partir de ontem
  if (!historico[hojeISO(cursor)]) cursor.setDate(cursor.getDate() - 1)
  while (historico[hojeISO(cursor)]) {
    dias += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return dias
}

/** Rodadas por dia das últimas `semanas` semanas, domingo a sábado, coluna = semana. */
export function gradeConstancia(
  historico: Record<string, number>,
  semanas = 12,
): { data: string; rodadas: number }[] {
  const fim = new Date()
  fim.setDate(fim.getDate() + (6 - fim.getDay()))
  const celulas: { data: string; rodadas: number }[] = []
  for (let i = semanas * 7 - 1; i >= 0; i--) {
    const d = new Date(fim)
    d.setDate(fim.getDate() - i)
    const iso = hojeISO(d)
    celulas.push({ data: iso, rodadas: historico[iso] ?? 0 })
  }
  return celulas
}
