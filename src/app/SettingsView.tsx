import type { Ajustes, Preset } from '../lib/types'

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

const CAMPOS: { chave: 'foco' | 'pausaCurta' | 'pausaLonga' | 'rodadas'; label: string; max: number }[] = [
  { chave: 'foco', label: 'Foco (min)', max: 180 },
  { chave: 'pausaCurta', label: 'Pausa curta (min)', max: 60 },
  { chave: 'pausaLonga', label: 'Pausa longa (min)', max: 90 },
  { chave: 'rodadas', label: 'Rodadas até a longa', max: 12 },
]

function Toggle({
  ligado,
  onClick,
  label,
  descricao,
}: {
  ligado: boolean
  onClick: () => void
  label: string
  descricao: string
}) {
  return (
    <button
      onClick={onClick}
      role="switch"
      aria-checked={ligado}
      className="flex w-full items-center justify-between gap-6 p-5 text-left transition-colors hover:bg-paper"
    >
      <span>
        <span className="block font-medium">{label}</span>
        <span className="mt-0.5 block text-sm text-mute">{descricao}</span>
      </span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          ligado ? 'bg-ink' : 'bg-ink/15'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
            ligado ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  )
}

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
    <div className="mx-auto max-w-4xl px-6 py-12">
      <p className="eyebrow text-mute">Você no controle</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Ajustes</h1>

      {/* presets */}
      <section className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold">Dê nome ao seu tempo</h2>
            <p className="mt-1 text-sm text-mute">
              Monte o bloco, batize a rodada e salve. Na próxima vez você só
              aperta start.
            </p>
          </div>
          <button
            onClick={onCriar}
            className="rounded border border-ink/25 px-4 py-2 text-sm font-medium transition-colors hover:border-ink"
          >
            Novo preset
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {presets.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelecionar(p.id)}
              className={`rounded-lg border p-5 text-left transition-colors ${
                p.id === presetAtivoId
                  ? 'border-ink bg-card'
                  : 'border-line bg-card/60 hover:border-ink/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow text-mute">
                  {p.classico ? 'Clássico' : 'Seu preset'}
                </span>
                {p.id === presetAtivoId && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
              </div>
              <p className="mt-3 font-semibold">{p.nome}</p>
              <p className="digits mt-2 text-sm text-mute">
                {p.foco} / {p.pausaCurta} / {p.pausaLonga} · {p.rodadas} rodadas
              </p>
            </button>
          ))}
        </div>

        {/* edição do preset selecionado */}
        <div className="mt-6 rounded-lg border border-line bg-card p-6">
          <div className="flex items-center justify-between gap-4">
            <label className="flex-1">
              <span className="eyebrow text-faint">Nome da rodada</span>
              <input
                value={ativo.nome}
                onChange={(e) => onAtualizar({ ...ativo, nome: e.target.value })}
                className="mt-2 w-full rounded border border-line bg-paper px-3 py-2.5 text-sm font-medium outline-none transition-colors focus:border-ink"
              />
            </label>
            {!ativo.classico && presets.length > 1 && (
              <button
                onClick={() => onRemover(ativo.id)}
                className="mt-6 rounded border border-ink/20 px-3 py-2.5 text-sm text-mute transition-colors hover:border-ink hover:text-ink"
              >
                Remover
              </button>
            )}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CAMPOS.map((campo) => (
              <label key={campo.chave}>
                <span className="eyebrow text-faint">{campo.label}</span>
                <input
                  type="number"
                  min={1}
                  max={campo.max}
                  value={ativo[campo.chave]}
                  onChange={(e) =>
                    onAtualizar({
                      ...ativo,
                      [campo.chave]: Math.max(1, Math.min(campo.max, Number(e.target.value) || 1)),
                    })
                  }
                  className="digits mt-2 w-full rounded border border-line bg-paper px-3 py-2.5 text-sm outline-none transition-colors focus:border-ink"
                />
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* comportamento */}
      <section className="mt-12">
        <h2 className="text-lg font-semibold">Comportamento</h2>
        <div className="mt-4 divide-y divide-line rounded-lg border border-line bg-card">
          <Toggle
            ligado={ajustes.modoSilencioso}
            onClick={() => setAjustes({ ...ajustes, modoSilencioso: !ajustes.modoSilencioso })}
            label="Modo silencioso"
            descricao="A sala escurece assim que a rodada começa."
          />
          <Toggle
            ligado={ajustes.som}
            onClick={() => setAjustes({ ...ajustes, som: !ajustes.som })}
            label="Som"
            descricao="Um toque discreto no fim de cada fase."
          />
          <Toggle
            ligado={ajustes.notificacoes}
            onClick={() => setAjustes({ ...ajustes, notificacoes: !ajustes.notificacoes })}
            label="Notificações"
            descricao="Aviso do navegador quando a rodada termina."
          />
        </div>
      </section>

      {/* dados */}
      <section className="mt-12">
        <h2 className="text-lg font-semibold">Dados</h2>
        <div className="mt-4 flex items-center justify-between rounded-lg border border-line bg-card p-5">
          <div>
            <p className="font-medium">Zerar histórico</p>
            <p className="mt-0.5 text-sm text-mute">
              Apaga o quadro de constância. Não tem volta.
            </p>
          </div>
          <button
            onClick={() => {
              if (confirm('Apagar todo o histórico de rodadas? Não tem volta.')) {
                onZerarHistorico()
              }
            }}
            className="rounded border border-ink/25 px-4 py-2 text-sm font-medium transition-colors hover:border-ink"
          >
            Zerar
          </button>
        </div>
      </section>
    </div>
  )
}
