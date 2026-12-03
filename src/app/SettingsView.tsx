import { useEffect, useState, type ReactNode } from 'react'
import type { Ajustes, Preset } from '../lib/types'
import { Badge } from '../components/Badge'
import { Botao } from '../components/Button'
import { SelectDS, CheckboxDS, InputDS } from '../components/Forms'
import { SectionHeading } from '../components/SectionHeading'
import { tocarChimeFocoConcluido } from '../lib/audio'
import { supabase } from '../lib/supabase'
import { sair, usuarioAtual } from '../lib/auth'
import { LogOut, Link2, CheckCircle2 } from 'lucide-react'

interface SettingsViewProps {
  preset: Preset
  ajustes: Ajustes
  onAtualizar: (preset: Preset) => void
  setAjustes: (ajustes: Ajustes) => void
}

function Row({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-10 border-b border-gray-200 py-5">
      <div className="max-w-[46ch]">
        <div className="text-[15px] font-medium leading-[1.3] text-gray-950">{title}</div>
        {hint && <div className="mt-1 text-xs text-gray-500">{hint}</div>}
      </div>
      <div className="min-w-[180px] shrink-0">{children}</div>
    </div>
  )
}

function opcoesCom(valor: string, opcoes: string[]): string[] {
  return opcoes.includes(valor) ? opcoes : [valor, ...opcoes]
}

export function SettingsView({ preset, ajustes, onAtualizar, setAjustes }: SettingsViewProps) {
  const [abaAtiva, setAbaAtiva] = useState<'pomodoro' | 'integracoes' | 'conta'>('pomodoro')
  const [chessUser, setChessUser] = useState('')
  const [chessSalvo, setChessSalvo] = useState<string | null>(null)
  const [stravaConectado, setStravaConectado] = useState(false)
  const [stravaAtleta, setStravaAtleta] = useState<string | null>(null)
  const [emailUsuario, setEmailUsuario] = useState<string | null>(null)
  const [salvandoChess, setSalvandoChess] = useState(false)

  const foco = `${preset.foco} min`
  const curta = `${preset.pausaCurta} min`
  const longa = `${preset.pausaLonga} min`
  const rounds = String(preset.rodadas)

  // Carrega status de integrações e usuário autenticado
  useEffect(() => {
    async function carregar() {
      const localUser = usuarioAtual()
      if (localUser?.email) {
        setEmailUsuario(localUser.email)
      }

      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return
        setEmailUsuario(user.email ?? localUser?.email ?? null)

      const { data: integracoes } = await supabase
        .from('integrations')
        .select('*')
        .eq('user_id', user.id)

      if (integracoes) {
        for (const it of integracoes) {
          if (it.provider === 'chess_com' && it.external_username) {
            setChessSalvo(it.external_username)
            setChessUser(it.external_username)
          }
          if (it.provider === 'strava' && it.external_athlete_id) {
            setStravaConectado(true)
            setStravaAtleta(it.external_athlete_id)
          }
        }
      }
    } catch {
      // Sem conexão Supabase, mantém sessão local
    }
  }
  carregar()
}, [])

  async function salvarChess() {
    if (!chessUser.trim()) return
    setSalvandoChess(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      await supabase.from('integrations').upsert({
        user_id: user.id,
        provider: 'chess_com',
        external_username: chessUser.trim(),
      })
      setChessSalvo(chessUser.trim())
    } catch (err) {
      console.error('Erro ao salvar Chess.com:', err)
    } finally {
      setSalvandoChess(false)
    }
  }

  async function desconectarIntegracao(provider: 'chess_com' | 'strava') {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      await supabase.from('integrations').delete().match({ user_id: user.id, provider })
      if (provider === 'chess_com') {
        setChessSalvo(null)
        setChessUser('')
      } else {
        setStravaConectado(false)
        setStravaAtleta(null)
      }
    } catch (err) {
      console.error('Erro ao desconectar:', err)
    }
  }

  async function conectarStrava() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      alert('Você precisa estar autenticado para conectar o Strava.')
      return
    }
    const clientId = '148208' // Strava Client ID padrão ou configurado
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://sexovlwlumzdbdogsopt.supabase.co'
    const redirectUri = `${supabaseUrl}/functions/v1/strava-oauth-callback`
    const stravaUrl = `https://www.strava.com/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=activity:read_all&state=${user.id}`
    window.location.href = stravaUrl
  }

  async function fazerLogout() {
    await sair()
    window.location.hash = ''
    window.location.reload()
  }

  return (
    <div className="min-h-[620px] rounded-[32px] border border-gray-200 bg-white p-10">
      <SectionHeading
        titulo="Configurações & Integrações"
        descricao="Ajuste os ritmos do timer, sincronize provedores externos ou gerencie sua sessão."
        acoes={<Badge tom="outline">Salvo automaticamente</Badge>}
      />

      {/* Abas internas */}
      <div className="mb-8 flex gap-2 border-b border-gray-200 pb-4">
        <button
          type="button"
          onClick={() => setAbaAtiva('pomodoro')}
          className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
            abaAtiva === 'pomodoro'
              ? 'bg-gray-950 text-white'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-950'
          }`}
        >
          Pomodoro
        </button>
        <button
          type="button"
          onClick={() => setAbaAtiva('integracoes')}
          className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
            abaAtiva === 'integracoes'
              ? 'bg-gray-950 text-white'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-950'
          }`}
        >
          Integrações
        </button>
        <button
          type="button"
          onClick={() => setAbaAtiva('conta')}
          className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
            abaAtiva === 'conta'
              ? 'bg-gray-950 text-white'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-950'
          }`}
        >
          Conta
        </button>
      </div>

      {/* ABA 1: POMODORO */}
      {abaAtiva === 'pomodoro' && (
        <div className="max-w-[820px]">
          <Row title="Duração do foco" hint="O pomodoro clássico é de 25 minutos.">
            <SelectDS
              valor={foco}
              opcoes={opcoesCom(foco, ['15 min', '25 min', '30 min', '45 min', '50 min'])}
              onChange={(e) => onAtualizar({ ...preset, foco: parseInt(e.target.value) })}
            />
          </Row>
          <Row title="Pausa curta" hint="Levante e descanse a visão da tela.">
            <SelectDS
              valor={curta}
              opcoes={opcoesCom(curta, ['3 min', '5 min', '10 min'])}
              onChange={(e) => onAtualizar({ ...preset, pausaCurta: parseInt(e.target.value) })}
            />
          </Row>
          <Row title="Pausa longa" hint="Feita a cada 4 rodadas concluídas.">
            <SelectDS
              valor={longa}
              opcoes={opcoesCom(longa, ['10 min', '15 min', '20 min', '30 min'])}
              onChange={(e) => onAtualizar({ ...preset, pausaLonga: parseInt(e.target.value) })}
            />
          </Row>
          <Row title="Rodadas antes da pausa longa">
            <SelectDS
              valor={rounds}
              opcoes={opcoesCom(rounds, ['3', '4', '5', '6'])}
              onChange={(e) => onAtualizar({ ...preset, rodadas: parseInt(e.target.value) })}
            />
          </Row>
          <Row
            title="Iniciar próxima sessão automaticamente"
            hint="Mantém o ritmo sem precisar tocar no teclado."
          >
            <CheckboxDS
              rotulo={ajustes.autoIniciar ? 'Ligado' : 'Desligado'}
              marcado={ajustes.autoIniciar}
              onChange={(e) => setAjustes({ ...ajustes, autoIniciar: e.target.checked })}
            />
          </Row>
          <Row title="Som de conclusão de foco" hint="Melodia de 4 notas sintetizada via Web Audio.">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => tocarChimeFocoConcluido()}
                className="cursor-pointer rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-100 active:scale-95 transition-all"
              >
                Testar som 🔔
              </button>
              <CheckboxDS
                rotulo={ajustes.som ? 'Ligado' : 'Desligado'}
                marcado={ajustes.som}
                onChange={(e) => setAjustes({ ...ajustes, som: e.target.checked })}
              />
            </div>
          </Row>
          <Row
            title="Escurecer tela durante o foco"
            hint="Diminui distrações visuais enquanto o cronômetro corre."
          >
            <CheckboxDS
              rotulo={ajustes.modoSilencioso ? 'Ligado' : 'Desligado'}
              marcado={ajustes.modoSilencioso}
              onChange={(e) => setAjustes({ ...ajustes, modoSilencioso: e.target.checked })}
            />
          </Row>
          <Row title="Meta diária" hint="Exibida na barra lateral e nas estatísticas.">
            <InputDS
              placeholder="8 pomodoros"
              valor={String(ajustes.metaDiaria)}
              onChange={(e) =>
                setAjustes({
                  ...ajustes,
                  metaDiaria: Math.max(1, Math.min(24, parseInt(e.target.value) || 8)),
                })
              }
            />
          </Row>

          <div className="mt-10 flex gap-3">
            <Botao>Salvar alterações</Botao>
            <Botao
              variante="ghost"
              onClick={() => onAtualizar({ ...preset, foco: 25, pausaCurta: 5, pausaLonga: 15, rodadas: 4 })}
            >
              Restaurar método clássico
            </Botao>
          </div>
        </div>
      )}

      {/* ABA 2: INTEGRAÇÕES */}
      {abaAtiva === 'integracoes' && (
        <div className="max-w-[820px] space-y-6">
          {/* Card Strava */}
          <div className="rounded-2xl border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fc4c02]/10 text-2xl">
                  🏃
                </div>
                <div>
                  <h4 className="text-[17px] font-semibold text-gray-950">Strava</h4>
                  <p className="text-xs text-gray-500">Corridas e pedaladas geram pontos de XP automaticamente no Focus.</p>
                </div>
              </div>
              <div>
                {stravaConectado ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Conectado (ID {stravaAtleta})
                  </span>
                ) : (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
                    Desconectado
                  </span>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {stravaConectado ? (
                <button
                  type="button"
                  onClick={() => desconectarIntegracao('strava')}
                  className="cursor-pointer rounded-full border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                >
                  Desconectar Strava
                </button>
              ) : (
                <button
                  type="button"
                  onClick={conectarStrava}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#fc4c02] px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#e04300]"
                >
                  <Link2 className="h-4 w-4" /> Conectar Strava via OAuth
                </button>
              )}
            </div>
          </div>

          {/* Card Chess.com */}
          <div className="rounded-2xl border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-500/10 text-2xl">
                  ♟️
                </div>
                <div>
                  <h4 className="text-[17px] font-semibold text-gray-950">Chess.com</h4>
                  <p className="text-xs text-gray-500">Partidas rápidas, blitz e clássicas convertidas em tempo de foco mental.</p>
                </div>
              </div>
              <div>
                {chessSalvo ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Conectado como @{chessSalvo}
                  </span>
                ) : (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
                    Desconectado
                  </span>
                )}
              </div>
            </div>

            <div className="mt-5 flex max-w-md items-center gap-3">
              <input
                type="text"
                placeholder="Seu usuário no Chess.com"
                value={chessUser}
                onChange={(e) => setChessUser(e.target.value)}
                className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-950 placeholder:text-gray-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={salvarChess}
                disabled={salvandoChess}
                className="cursor-pointer rounded-xl bg-gray-950 px-5 py-2 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
              >
                {salvandoChess ? 'Salvando...' : 'Salvar'}
              </button>
              {chessSalvo && (
                <button
                  type="button"
                  onClick={() => desconectarIntegracao('chess_com')}
                  className="cursor-pointer text-xs font-semibold text-rose-600 hover:underline"
                >
                  Remover
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ABA 3: CONTA */}
      {abaAtiva === 'conta' && (
        <div className="max-w-[820px] space-y-6">
          <div className="rounded-2xl border border-gray-200 p-6">
            <h4 className="text-[17px] font-semibold text-gray-950">Sua Conta</h4>
            <p className="mt-1 text-xs text-gray-500">
              {emailUsuario ? `Conectado como ${emailUsuario}` : 'Sessão local (não autenticado no Supabase)'}
            </p>

            <div className="mt-6 border-t border-gray-100 pt-6">
              <button
                type="button"
                onClick={fazerLogout}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-rose-200 bg-rose-50/50 px-5 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
              >
                <LogOut className="h-4 w-4" /> Sair da conta (Logout)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
