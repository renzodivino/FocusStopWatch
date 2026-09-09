import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { BookOpen, Code2, Dumbbell, Sparkles, ArrowRight, Check } from 'lucide-react'

interface OnboardingModalProps {
  onConcluir: () => void
}

const AREAS = [
  { id: 'estudo', nome: 'Estudo Acadêmico', desc: 'Faculdade, concursos, leituras densas', icone: BookOpen },
  { id: 'dev', nome: 'Desenvolvimento & Código', desc: 'Sprints de software, bugs e arquitetura', icone: Code2 },
  { id: 'fisico', nome: 'Treino & Esportes', desc: 'Corrida, ciclismo, musculação', icone: Dumbbell },
  { id: 'xadrez', nome: 'Xadrez & Estratégia', desc: 'Partidas e resolução de táticas', icone: () => <span className="text-xl">♟️</span> },
]

export function OnboardingModal({ onConcluir }: OnboardingModalProps) {
  const [passo, setPasso] = useState<1 | 2>(1)
  const [areaEscolhida, setAreaEscolhida] = useState('estudo')
  const [chessUser, setChessUser] = useState('')
  const [salvando, setSalvando] = useState(false)

  async function finalizar() {
    setSalvando(true)
    try {
      localStorage.setItem('focus:onboarding_completed', 'true')
      localStorage.setItem('focus:area_principal', areaEscolhida)

      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        // Atualiza metadata do usuário com a área principal
        await supabase.auth.updateUser({
          data: { area_principal: areaEscolhida }
        })

        // Se informou username do Chess.com, salva integração
        if (chessUser.trim()) {
          await supabase.from('integrations').upsert({
            user_id: user.id,
            provider: 'chess_com',
            external_username: chessUser.trim(),
          })
        }
      }
    } catch (err) {
      console.warn('Erro ao salvar onboarding:', err)
    } finally {
      setSalvando(false)
      onConcluir()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-[28px] border border-gray-100 bg-white p-8 shadow-2xl">
        {passo === 1 ? (
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              <Sparkles className="h-3.5 w-3.5" /> Boas-vindas ao Focus
            </div>
            <h2 className="display mt-3 text-2xl font-bold tracking-tight text-gray-950">
              Qual é a sua principal área de foco?
            </h2>
            <p className="mt-1.5 text-sm text-gray-600">
              Personalizaremos sua pontuação e recomendações para o seu ritmo.
            </p>

            <div className="mt-6 grid gap-3">
              {AREAS.map((a) => {
                const Icone = a.icone
                const selecionado = areaEscolhida === a.id
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAreaEscolhida(a.id)}
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                      selecionado
                        ? 'border-blue-600 bg-blue-50/40 shadow-xs'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                        selecionado ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      <Icone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-gray-950">{a.nome}</div>
                      <div className="text-xs text-gray-500">{a.desc}</div>
                    </div>
                    {selecionado && <Check className="h-5 w-5 text-blue-600 shrink-0" />}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => setPasso(2)}
              className="mt-8 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gray-950 px-6 text-sm font-semibold text-white transition-all hover:bg-gray-800 active:scale-[0.99]"
            >
              Continuar <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
              Integrações Automáticas
            </div>
            <h2 className="display mt-3 text-2xl font-bold tracking-tight text-gray-950">
              Conecte suas atividades
            </h2>
            <p className="mt-1.5 text-sm text-gray-600">
              Suas partidas e treinos contam XP para seu placar no Focus.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">♟️</span>
                  <div>
                    <div className="text-sm font-semibold text-gray-950">Chess.com</div>
                    <div className="text-xs text-gray-500">Sincroniza suas partidas automaticamente</div>
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Seu nome de usuário no Chess.com (ex: magnus)"
                  value={chessUser}
                  onChange={(e) => setChessUser(e.target.value)}
                  className="mt-3 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-950 placeholder:text-gray-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🏃</span>
                    <div>
                      <div className="text-sm font-semibold text-gray-950">Strava</div>
                      <div className="text-xs text-gray-500">Corridas e pedaladas geram XP</div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 font-medium">Disponível em Ajustes</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={() => finalizar()}
                disabled={salvando}
                className="flex-1 cursor-pointer rounded-full border border-gray-200 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 active:scale-[0.99]"
              >
                Conectar depois
              </button>
              <button
                type="button"
                onClick={() => finalizar()}
                disabled={salvando}
                className="flex-1 cursor-pointer rounded-full bg-gray-950 py-3 text-sm font-semibold text-white hover:bg-gray-800 active:scale-[0.99]"
              >
                {salvando ? 'Salvando...' : 'Concluir e Começar'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
