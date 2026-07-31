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
  historicoMin: {},
  focosPulados: 0,
  ajustes: {
    som: true,
    notificacoes: true,
    modoSilencioso: true,
    autoIniciar: true,
    metaDiaria: 8,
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
      historicoMin: salvo.historicoMin ?? {},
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

/** Semana corrente, segunda a domingo, como na tela de referência. */
export function semanaAtual(
  historico: Record<string, number>,
): { dia: string; rodadas: number }[] {
  const rotulos = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const hoje = new Date()
  const segunda = new Date(hoje)
  segunda.setDate(hoje.getDate() - ((hoje.getDay() + 6) % 7))
  return rotulos.map((dia, i) => {
    const d = new Date(segunda)
    d.setDate(segunda.getDate() + i)
    return { dia, rodadas: historico[hojeISO(d)] ?? 0 }
  })
}

export function formatarHoras(totalMin: number): string {
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  if (h === 0) return `${m}m`
  return `${h}h ${m.toString().padStart(2, '0')}m`
}
