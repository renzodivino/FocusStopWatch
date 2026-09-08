import type { ReactNode } from 'react'
import type { Ajustes, Preset } from '../lib/types'
import { Badge } from '../components/Badge'
import { Botao } from '../components/Button'
import { SelectDS, CheckboxDS, InputDS } from '../components/Forms'
import { SectionHeading } from '../components/SectionHeading'
import { tocarChimeFocoConcluido } from '../lib/audio'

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
  const foco = `${preset.foco} min`
  const curta = `${preset.pausaCurta} min`
  const longa = `${preset.pausaLonga} min`
  const rounds = String(preset.rodadas)

  return (
    <div className="min-h-[620px] rounded-[32px] border border-gray-200 bg-white p-10">
      <SectionHeading
        titulo="Settings"
        descricao="The defaults are the classic method. Change them only if you know why."
        acoes={<Badge tom="outline">Saved automatically</Badge>}
      />

      <div className="max-w-[820px]">
        <Row title="Focus length" hint="The classic pomodoro is 25 minutes.">
          <SelectDS
            valor={foco}
            opcoes={opcoesCom(foco, ['15 min', '25 min', '30 min', '45 min', '50 min'])}
            onChange={(e) => onAtualizar({ ...preset, foco: parseInt(e.target.value) })}
          />
        </Row>
        <Row title="Short break" hint="Stand up, look away from the screen.">
          <SelectDS
            valor={curta}
            opcoes={opcoesCom(curta, ['3 min', '5 min', '10 min'])}
            onChange={(e) => onAtualizar({ ...preset, pausaCurta: parseInt(e.target.value) })}
          />
        </Row>
        <Row title="Long break" hint="Taken after every four focus rounds.">
          <SelectDS
            valor={longa}
            opcoes={opcoesCom(longa, ['10 min', '15 min', '20 min', '30 min'])}
            onChange={(e) => onAtualizar({ ...preset, pausaLonga: parseInt(e.target.value) })}
          />
        </Row>
        <Row title="Rounds before a long break">
          <SelectDS
            valor={rounds}
            opcoes={opcoesCom(rounds, ['3', '4', '5', '6'])}
            onChange={(e) => onAtualizar({ ...preset, rodadas: parseInt(e.target.value) })}
          />
        </Row>
        <Row
          title="Start the next session automatically"
          hint="Keeps the rhythm without touching the keyboard."
        >
          <CheckboxDS
            rotulo={ajustes.autoIniciar ? 'On' : 'Off'}
            marcado={ajustes.autoIniciar}
            onChange={(e) => setAjustes({ ...ajustes, autoIniciar: e.target.checked })}
          />
        </Row>
        <Row title="Chime when a session ends" hint="A single soft tone, no repeat.">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => tocarChimeFocoConcluido()}
              className="cursor-pointer rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-100 active:scale-95 transition-all"
            >
              Testar som 🔔
            </button>
            <CheckboxDS
              rotulo={ajustes.som ? 'On' : 'Off'}
              marcado={ajustes.som}
              onChange={(e) => setAjustes({ ...ajustes, som: e.target.checked })}
            />
          </div>
        </Row>
        <Row
          title="Dim the room during focus"
          hint="Darkens the whole app while a focus session runs."
        >
          <CheckboxDS
            rotulo={ajustes.modoSilencioso ? 'On' : 'Off'}
            marcado={ajustes.modoSilencioso}
            onChange={(e) => setAjustes({ ...ajustes, modoSilencioso: e.target.checked })}
          />
        </Row>
        <Row title="Daily goal" hint="Shown in the sidebar and on the stats screen.">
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
          <Botao>Save changes</Botao>
          <Botao
            variante="ghost"
            onClick={() => onAtualizar({ ...preset, foco: 25, pausaCurta: 5, pausaLonga: 15, rodadas: 4 })}
          >
            Reset to the classic method
          </Botao>
        </div>
      </div>
    </div>
  )
}
