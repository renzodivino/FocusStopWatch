import type { ReactNode } from 'react'
import type { Ajustes, Preset } from '../lib/types'
import { PresetCard } from '../components/PresetCard'
import { Badge } from '../components/Badge'
import { Botao } from '../components/Button'

interface SettingsViewProps {
  presets: Preset[]
  presetAtivoId: string
  ajustes: Ajustes
  onSelecionar: (id: string) => void
  onAtualizar: (preset: Preset) => void
  onCriar: () => void
  onRemover: (id: string) => void
  setAjustes: (ajustes: Ajustes) => void
  onZerarHistorico: () => void
}

function Linha({ titulo, dica, children }: { titulo: string; dica?: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-10 border-b border-gray-200 py-5">
      <div className="max-w-[46ch]">
        <div className="text-[15px] font-medium text-gray-950">{titulo}</div>
        {dica && <div className="mt-1 text-xs text-gray-500">{dica}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function Chave({ ligado, onClick }: { ligado: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      role="switch"
      aria-checked={ligado}
      className={`relative h-7 w-12 cursor-pointer rounded-full transition-colors duration-150 ${
        ligado ? 'bg-gray-950' : 'bg-gray-200'
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-xs transition-all duration-200 ${
          ligado ? 'left-6' : 'left-1'
        }`}
      />
    </button>
  )
}

const CAMPO_NUM =
  'digits h-11 w-24 rounded-[10px] border border-gray-200 bg-white px-3 text-center text-[15px] text-gray-950 outline-none transition-colors duration-150 focus:border-violet-500 focus:shadow-[0_0_0_3px_var(--color-violet-50)]'

const DURACOES: { chave: 'foco' | 'pausaCurta' | 'pausaLonga' | 'rodadas'; label: string; dica: string; max: number }[] = [
  { chave: 'foco', label: 'Duração do foco', dica: 'O pomodoro clássico tem 25 minutos.', max: 180 },
  { chave: 'pausaCurta', label: 'Pausa curta', dica: 'Levanta, olha para longe da tela.', max: 60 },
  { chave: 'pausaLonga', label: 'Pausa longa', dica: 'Tirada depois de cada bloco de rodadas.', max: 90 },
  { chave: 'rodadas', label: 'Rodadas até a pausa longa', dica: 'O clássico são quatro.', max: 12 },
]

export function SettingsView({
  presets,
  presetAtivoId,
  ajustes,
  onSelecionar,
  onAtualizar,
  onCriar,
  onRemover,
  setAjustes,
  onZerarHistorico,
}: SettingsViewProps) {
  const ativo = presets.find((p) => p.id === presetAtivoId) ?? presets[0]

  return (
    <div className="min-h-[620px] rounded-[32px] border border-gray-200 bg-white p-10 shadow-s">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="display text-[30px] font-semibold tracking-tight text-gray-950">
            Ajustes
          </h1>
          <p className="mt-2 max-w-[56ch] text-[15px] text-gray-500">
            O padrão é o método clássico. Mude só se souber por quê.
          </p>
        </div>
        <Badge tom="outline">Salvo automaticamente</Badge>
      </div>

      {/* ===== Presets ===== */}
      <section className="mt-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="display text-[19px] font-semibold text-gray-950">
              Dê nome ao seu tempo
            </h2>
            <p className="mt-1 text-[13.5px] text-gray-500">
              Monte o bloco, batize a rodada e salve. Clique no nome para
              editar.
            </p>
          </div>
          <Botao variante="secondary" tamanho="sm" onClick={onCriar}>
            Novo preset
          </Botao>
        </div>

        <div className="grid gap-3.5 lg:grid-cols-3">
          {presets.map((p) => (
            <PresetCard
              key={p.id}
              nome={p.nome}
              dono={p.classico ? 'Clássico' : 'Seu preset'}
              foco={p.foco}
              pausa={p.pausaCurta}
              longa={p.pausaLonga}
              rodadas={p.rodadas}
              selecionado={p.id === presetAtivoId}
              editavel={!p.classico}
              onSelect={() => onSelecionar(p.id)}
              onRename={(nome) => onAtualizar({ ...p, nome })}
            />
          ))}
        </div>

        {!ativo.classico && presets.length > 1 && (
          <div className="mt-4 text-right">
            <button
              onClick={() => onRemover(ativo.id)}
              className="cursor-pointer text-[13.5px] text-gray-500 underline-offset-2 transition-colors hover:text-gray-950 hover:underline"
            >
              Remover o preset "{ativo.nome}"
            </button>
          </div>
        )}
      </section>

      {/* ===== Durações do preset selecionado ===== */}
      <section className="mt-12 max-w-[820px]">
        <h2 className="display text-[19px] font-semibold text-gray-950">
          Durações — {ativo.nome}
        </h2>
        {DURACOES.map((d) => (
          <Linha key={d.chave} titulo={d.label} dica={d.dica}>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={d.max}
                value={ativo[d.chave]}
                onChange={(e) =>
                  onAtualizar({
                    ...ativo,
                    [d.chave]: Math.max(1, Math.min(d.max, Number(e.target.value) || 1)),
                  })
                }
                className={CAMPO_NUM}
              />
              <span className="w-8 text-[13.5px] text-gray-500">
                {d.chave === 'rodadas' ? '' : 'min'}
              </span>
            </div>
          </Linha>
        ))}
      </section>

      {/* ===== Comportamento ===== */}
      <section className="mt-12 max-w-[820px]">
        <h2 className="display text-[19px] font-semibold text-gray-950">Comportamento</h2>
        <Linha
          titulo="Começar a próxima sessão automaticamente"
          dica="Mantém o ritmo sem encostar no teclado."
        >
          <Chave
            ligado={ajustes.autoIniciar}
            onClick={() => setAjustes({ ...ajustes, autoIniciar: !ajustes.autoIniciar })}
          />
        </Linha>
        <Linha titulo="Toque quando a sessão termina" dica="Um único tom suave, sem repetição.">
          <Chave
            ligado={ajustes.som}
            onClick={() => setAjustes({ ...ajustes, som: !ajustes.som })}
          />
        </Linha>
        <Linha titulo="Notificações do navegador" dica="Aviso quando a rodada termina.">
          <Chave
            ligado={ajustes.notificacoes}
            onClick={() => setAjustes({ ...ajustes, notificacoes: !ajustes.notificacoes })}
          />
        </Linha>
        <Linha
          titulo="Escurecer a sala durante o foco"
          dica="Escurece o app inteiro enquanto uma rodada de foco corre."
        >
          <Chave
            ligado={ajustes.modoSilencioso}
            onClick={() => setAjustes({ ...ajustes, modoSilencioso: !ajustes.modoSilencioso })}
          />
        </Linha>
        <Linha titulo="Meta diária" dica="Aparece na barra lateral e nas estatísticas.">
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={24}
              value={ajustes.metaDiaria}
              onChange={(e) =>
                setAjustes({
                  ...ajustes,
                  metaDiaria: Math.max(1, Math.min(24, Number(e.target.value) || 1)),
                })
              }
              className={CAMPO_NUM}
            />
            <span className="w-16 text-[13.5px] text-gray-500">rodadas</span>
          </div>
        </Linha>
      </section>

      {/* ===== Dados ===== */}
      <div className="mt-10 flex flex-wrap gap-3">
        <Botao
          variante="secondary"
          onClick={() =>
            onAtualizar({ ...ativo, foco: 25, pausaCurta: 10, pausaLonga: 15, rodadas: 4 })
          }
        >
          Voltar ao método clássico
        </Botao>
        <Botao
          variante="ghost"
          onClick={() => {
            if (confirm('Apagar todo o histórico de rodadas? Não tem volta.')) {
              onZerarHistorico()
            }
          }}
        >
          Zerar histórico
        </Botao>
      </div>
    </div>
  )
}
