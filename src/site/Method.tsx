import { useState } from 'react'
import type { FaseId } from '../lib/types'
import { MODO_SESSAO } from '../lib/types'
import type { Pagina } from './SiteShell'
import { Section } from './Section'
import { SectionHeading } from '../components/SectionHeading'
import { Card } from '../components/Card'
import { SessionTabs } from '../components/SessionTabs'
import { TimerDial } from '../components/TimerDial'
import { StepList } from '../components/StepList'
import { Photo } from '../components/Photo'
import { GlassPanel } from '../components/GlassPanel'
import { Botao } from '../components/Button'

const LENGTHS: Record<FaseId, number> = { foco: 25 * 60, pausaCurta: 5 * 60, pausaLonga: 15 * 60 }

const LABELS: Record<FaseId, string> = {
  foco: 'Focus',
  pausaCurta: 'Short break',
  pausaLonga: 'Long break',
}

const HEADS: Record<FaseId, string> = {
  foco: '25 minutes of work',
  pausaCurta: '5 minutes off',
  pausaLonga: '15 minutes off',
}

const NOTES: Record<FaseId, string> = {
  foco: "Long enough to get somewhere, short enough that starting isn't a decision. Phone face down, one task, no tabs.",
  pausaCurta:
    'Stand up. Look at something more than six metres away. Do not open a feed — the break is for your eyes, not your thumbs.',
  pausaLonga:
    'Taken after four rounds. Eat, walk, or do nothing. This is when the reading you did actually settles.',
}

export function Method({ setPagina }: { setPagina: (p: Pagina) => void }) {
  const [mode, setMode] = useState<FaseId>('foco')
  return (
    <>
      <Section className="pt-40">
        <SectionHeading
          empilhado
          eyebrow="The method"
          titulo="Francesco Cirillo's kitchen timer, minus the tomato."
          descricao="Developed in the late 1980s and still the most reliable way to make studying countable. Focus ships it as the default and doesn't argue with it."
        />
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.2fr]">
          <Card variante="sunken" className="grid justify-items-center gap-6 p-10">
            <SessionTabs valor={mode} onChange={setMode} />
            <TimerDial
              restante={LENGTHS[mode]}
              total={LENGTHS[mode]}
              modo={MODO_SESSAO[mode]}
              rodando={false}
              size={230}
              rotulo={LABELS[mode]}
            />
          </Card>
          <div>
            <h3 className="display m-0 text-[30px] font-semibold leading-[1.28] tracking-tight text-gray-950">
              {HEADS[mode]}
            </h3>
            <p className="mt-4 max-w-[50ch] text-[17px] leading-[1.55] text-gray-500">
              {NOTES[mode]}
            </p>
          </div>
        </div>
      </Section>

      <Section tom="subtle" apertada>
        <SectionHeading
          titulo="The four rules"
          descricao="They are boring on purpose. That's why they hold up in exam week."
        />
        <StepList
          passos={[
            { titulo: 'One task per round', descricao: "If it doesn't fit in 25 minutes, split it into two tasks." },
            { titulo: 'Interruptions void the round', descricao: 'Note the distraction, finish the round, deal with it in the break.' },
            { titulo: 'Estimate before you start', descricao: 'Guessing badly is fine — guessing teaches you your real pace.' },
            { titulo: 'Count what you finished', descricao: 'The number at the end of the day is the only score that matters.' },
          ]}
        />
      </Section>

      <Section>
        <div className="relative overflow-hidden rounded-[32px]">
          <Photo src="/photos/metodo.jpg" tom="accent" ratio="21 / 8" alt="Library study desk" overlay="full" radius="32px" />
          <GlassPanel
            tom="light"
            className="absolute bottom-10 left-10 right-10 flex flex-wrap items-center justify-between gap-8"
          >
            <div>
              <div className="display text-[30px] font-semibold leading-[1.28] tracking-tight">
                Try one round right now.
              </div>
              <p className="mt-1.5 text-[15px] text-white/70">
                No account, no setup. Twenty-five minutes from this click.
              </p>
            </div>
            <Botao variante="glass" tamanho="lg" seta onClick={() => setPagina('Get started')}>
              Start the timer
            </Botao>
          </GlassPanel>
        </div>
      </Section>
    </>
  )
}
