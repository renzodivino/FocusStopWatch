import { useEffect, useState } from 'react'
import type { Tarefa } from '../lib/types'
import {
  diasSeguidos,
  gradeConstancia,
  semanaAtual,
  totalRodadas,
} from '../lib/storage'
import { StreakGrid } from '../components/StreakGrid'
import { Stat } from '../components/Stat'
import { Badge } from '../components/Badge'
import { Card } from '../components/Card'
import { SectionHeading } from '../components/SectionHeading'
import { supabase } from '../lib/supabase'
import {
  Flame,
  BookOpen,
  Code2,
  Dumbbell,
  Sparkles,
} from 'lucide-react'

interface StatsViewProps {
  historico: Record<string, number>
  historicoMin: Record<string, number>
  focosPulados: number
  tarefas: Tarefa[]
}

interface UserScore {
  level: number
  xp: number
  total_points: number
  current_streak: number
  longest_streak: number
}

interface ActivityItem {
  id: string
  type: string
  source: string
  value: number
  points: number
  occurred_at: string
  metadata?: {
    tarefa_titulo?: string
    preset_nome?: string
    opponent?: string
    result?: string
  }
}

interface ConquistaDef {
  key: string
  titulo: string
  descricao: string
  icone: string
}

const CONQUISTAS_CATALOGO: ConquistaDef[] = [
  {
    key: 'primeiro_foco',
    titulo: 'Primeira Vitória',
    descricao: 'Concluiu o primeiro ciclo de foco.',
    icone: '🎯',
  },
  {
    key: 'streak_7',
    titulo: 'Semana Imbatível',
    descricao: 'Manteve 7 dias ininterruptos de foco.',
    icone: '🔥',
  },
  {
    key: 'streak_30',
    titulo: 'Mestre da Constância',
    descricao: '30 dias seguidos de constância absoluta.',
    icone: '👑',
  },
  {
    key: 'multi_area',
    titulo: 'Mente e Corpo',
    descricao: 'Atividades em mais de uma área integrada.',
    icone: '⚡',
  },
]

function iconePorTipo(tipo: string) {
  switch (tipo.toLowerCase()) {
    case 'dev':
      return <Code2 className="h-4 w-4 text-emerald-500" />
    case 'corrida':
    case 'ciclismo':
    case 'fisico':
      return <Dumbbell className="h-4 w-4 text-amber-500" />
    case 'xadrez':
      return <span className="text-sm">♟️</span>
    case 'estudo':
    default:
      return <BookOpen className="h-4 w-4 text-blue-500" />
  }
}

export function StatsView({ historico, historicoMin, focosPulados, tarefas }: StatsViewProps) {
  const [score, setScore] = useState<UserScore | null>(null)
  const [atividades, setAtividades] = useState<ActivityItem[]>([])
  const [conquistasDesbloqueadas, setConquistasDesbloqueadas] = useState<Set<string>>(new Set())

  // Carrega dados da nuvem Supabase em tempo real
  useEffect(() => {
    let montado = true

    async function carregarDadosNuvem() {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user || !montado) return

        // 1. Placar
        const { data: scoreData } = await supabase
          .from('user_score')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle()

        if (montado && scoreData) {
          setScore(scoreData as UserScore)
        }

        // 2. Últimas atividades
        const { data: actData } = await supabase
          .from('activities')
          .select('*')
          .eq('user_id', user.id)
          .order('occurred_at', { ascending: false })
          .limit(10)

        if (montado && actData) {
          setAtividades(actData as ActivityItem[])
        }

        // 3. Conquistas
        const { data: achData } = await supabase
          .from('achievements')
          .select('key')
          .eq('user_id', user.id)

        if (montado) {
          const keys = new Set((achData || []).map((a) => a.key))
          // Adiciona conquista de primeiro foco se tiver pontos
          if ((scoreData?.total_points ?? 0) > 0) {
            keys.add('primeiro_foco')
          }
          if ((actData || []).some((a) => a.type !== 'estudo')) {
            keys.add('multi_area')
          }
          setConquistasDesbloqueadas(keys)
        }
      } catch (err) {
        console.warn('Erro ao carregar dados do Supabase:', err)
      }
    }

    carregarDadosNuvem()
    return () => {
      montado = false
    }
  }, [])

  // Estatísticas locais de fallback
  const total = totalRodadas(historico)
  const streakLocal = diasSeguidos(historico)
  const minutosTotais = Object.values(historicoMin).reduce((s, n) => s + n, 0)
  const horas = `${Math.round(minutosTotais / 60)}h`
  const diasAtivos = Object.values(historico).filter((n) => n > 0).length
  const media = diasAtivos > 0 ? (total / diasAtivos).toFixed(1) : '0'
  const semSkip =
    total + focosPulados > 0 ? `${Math.round((total / (total + focosPulados)) * 100)}%` : '—'

  const week = semanaAtual(historico)
  const peak = Math.max(1, ...week.map((w) => w.rodadas))

  const porMateria = tarefas.reduce<Record<string, number>>((acc, t) => {
    if (t.feitas === 0) return acc
    const chave = t.materia || t.categoria || 'Geral'
    acc[chave] = (acc[chave] ?? 0) + t.feitas
    return acc
  }, {})
  const subjects = Object.entries(porMateria).sort((a, b) => b[1] - a[1])
  const totalSubj = subjects.reduce((s, [, n]) => s + n, 0)

  // Cálculos de XP e nível
  const nivelAtual = score?.level ?? 1
  const xpAtual = score?.xp ?? 0
  const xpNivelBase = Math.floor(100 * Math.pow(nivelAtual - 1, 1.5))
  const xpProxNivel = Math.floor(100 * Math.pow(nivelAtual, 1.5))
  const xpProgresso = Math.max(0, xpAtual - xpNivelBase)
  const xpNecessario = Math.max(1, xpProxNivel - xpNivelBase)
  const pctNivel = Math.min(100, Math.round((xpProgresso / xpNecessario) * 100))

  const streakReal = score ? score.current_streak : streakLocal
  const emChamas = streakReal > 0

  return (
    <div className="grid gap-6">
      {/* 1. SEÇÃO DE GAMIFICAÇÃO NATIVA (SUPABASE LIVE) */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Card Nível & XP */}
        <Card variante="plain" className="p-7">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-gray-500">Nível & Progresso</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
              <Sparkles className="h-3 w-3" /> Nível {nivelAtual}
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="display text-[32px] font-bold tracking-tight text-gray-950">
              {score?.total_points ?? 0}
            </span>
            <span className="text-sm font-medium text-gray-500">pontos totais</span>
          </div>
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs text-gray-600">
              <span>{xpProgresso} XP neste nível</span>
              <span>{xpNecessario} XP para Nível {nivelAtual + 1}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${pctNivel}%`,
                  background: 'linear-gradient(90deg, #3b82f6 0%, #2563eb 100%)',
                }}
              />
            </div>
          </div>
        </Card>

        {/* Card Streak */}
        <Card variante="plain" className="p-7">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-gray-500">Constância Diária</span>
            {emChamas && (
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-600">
                <Flame className="h-3 w-3 fill-orange-500 text-orange-500" /> Em chamas!
              </span>
            )}
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="display text-[32px] font-bold tracking-tight text-gray-950">
              {streakReal}
            </span>
            <span className="text-sm font-medium text-gray-500">
              {streakReal === 1 ? 'dia seguido' : 'dias seguidos'}
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-gray-500">
            Recorde histórico: <strong className="text-gray-900">{score?.longest_streak ?? streakLocal} dias</strong>.
            {emChamas ? ' Não quebre a corrente hoje!' : ' Conclua um foco para acender o fogo.'}
          </p>
        </Card>

        {/* Card Conquistas */}
        <Card variante="plain" className="p-7">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-gray-500">Conquistas</span>
            <span className="text-xs font-semibold text-gray-600">
              {conquistasDesbloqueadas.size} / {CONQUISTAS_CATALOGO.length}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {CONQUISTAS_CATALOGO.map((c) => {
              const desbloqueada = conquistasDesbloqueadas.has(c.key)
              return (
                <div
                  key={c.key}
                  title={`${c.titulo}: ${c.descricao}`}
                  className={`flex items-center gap-2 rounded-xl border p-2.5 transition-all ${
                    desbloqueada
                      ? 'border-amber-200 bg-amber-50/50 text-amber-950'
                      : 'border-gray-200 bg-gray-50/50 opacity-40 text-gray-400'
                  }`}
                >
                  <span className="text-lg">{c.icone}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold">{c.titulo}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* 2. FEED DE ATIVIDADES RECENTES (INTEGRAÇÃO COMPLETA) */}
      {atividades.length > 0 && (
        <div className="rounded-[32px] border border-gray-200 bg-white p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="display text-[19px] font-semibold text-gray-950">Atividades Recentes</h3>
              <p className="text-xs text-gray-500 mt-0.5">Pontos creditados automaticamente pelo motor do Focus</p>
            </div>
            <Badge tom="accent">{atividades.length} sincronizadas</Badge>
          </div>
          <div className="grid gap-2.5">
            {atividades.map((a) => {
              const data = new Date(a.occurred_at)
              const dataFormatada = data.toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              })
              const labelValor =
                a.type === 'xadrez'
                  ? `${a.value} min partida`
                  : a.type === 'corrida' || a.type === 'ciclismo'
                    ? `${a.value} km`
                    : `${a.value} min foco`

              return (
                <div
                  key={a.id}
                  className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-gray-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-gray-100">
                      {iconePorTipo(a.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold capitalize text-gray-900">
                          {a.metadata?.tarefa_titulo || a.metadata?.preset_nome || a.type}
                        </span>
                        <span className="rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-600 uppercase">
                          {a.source}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">{labelValor} · {dataFormatada}</div>
                    </div>
                  </div>
                  <div className="digits text-sm font-semibold text-emerald-600">
                    +{a.points} pts
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* 3. TERMO & CONSTÂNCIA (HEATMAP) */}
      <div className="rounded-[32px] border border-gray-200 bg-white p-10">
        <SectionHeading
          titulo="Histórico e Constância"
          descricao="A constância vence a intensidade — o registro honesto do seu esforço."
          acoes={<Badge tom="accent">{streakReal} dias seguidos</Badge>}
        />
        <div className="mb-10 flex flex-wrap gap-x-20 gap-y-8">
          <Stat grande valor={String(total)} rotulo="Rodadas no período" />
          <Stat grande valor={horas} rotulo="Tempo focado" />
          <Stat grande valor={semSkip} rotulo="Sessões concluídas sem pular" />
          <Stat grande valor={media} rotulo="Média diária" />
        </div>
        <div className="overflow-x-auto">
          <StreakGrid
            celulas={gradeConstancia(historico, 12)}
            max={8}
            rotulo="Últimas 12 semanas · tons mais escuros indicam mais rodadas"
          />
        </div>
      </div>

      {/* 4. DIVISÃO SEMANAL & POR MATÉRIA */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card variante="plain" className="p-8">
          <h3 className="display m-0 mb-8 text-[19px] font-semibold leading-[1.28] text-gray-950">
            Esta semana
          </h3>
          <div className="flex h-[150px] items-end gap-4">
            {week.map((w) => (
              <div key={w.dia} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                <span className="digits text-xs text-gray-500">{w.rodadas}</span>
                <div
                  className="w-full rounded-[10px] transition-all duration-500"
                  style={{
                    height: `${(w.rodadas / peak) * 100}%`,
                    minHeight: w.rodadas > 0 ? 8 : 3,
                    background:
                      w.rodadas === peak && w.rodadas > 0
                        ? 'var(--session-focus)'
                        : 'var(--color-violet-100)',
                  }}
                />
                <span className="text-xs text-gray-400">{w.dia}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card variante="plain" className="p-8">
          <h3 className="display m-0 mb-8 text-[19px] font-semibold leading-[1.28] text-gray-950">
            Onde o tempo foi gasto
          </h3>
          {subjects.length === 0 ? (
            <p className="text-[13.5px] text-gray-500">
              Conclua rodadas com tarefas associadas para visualizar a distribuição por matéria/área aqui.
            </p>
          ) : (
            <div className="grid gap-5">
              {subjects.map(([name, n]) => (
                <div key={name}>
                  <div className="mb-1.5 flex justify-between text-[13.5px]">
                    <span className="text-gray-700">{name}</span>
                    <span className="digits text-gray-500">
                      {n} · {Math.round((n / totalSubj) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(n / totalSubj) * 100}%`,
                        background: 'var(--session-focus)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
