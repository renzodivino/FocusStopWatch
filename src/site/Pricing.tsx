import { useState } from 'react'
import type { Pagina } from './SiteShell'
import { Section } from './Section'
import { SectionHeading } from '../components/SectionHeading'
import { Card } from '../components/Card'
import { Badge } from '../components/Badge'
import { Botao } from '../components/Button'
import { Stat } from '../components/Stat'
import { StreakGrid } from '../components/StreakGrid'

const PLANS = [
  {
    name: 'Student',
    price: 'Free',
    note: 'With a .edu address',
    features: ['The full timer and queue', '12-week streak grid', 'Three subjects', 'Web and mobile'],
  },
  {
    name: 'Term',
    price: 'R$ 12 /mês',
    note: 'Most chosen',
    featured: true,
    features: ['Unlimited subjects', 'Full term statistics', 'Quiet mode & custom chimes', 'Export your record as PDF'],
  },
  {
    name: 'Study group',
    price: 'R$ 39 /mês',
    note: 'Up to 8 people',
    features: ['Shared queues', 'Group streaks and rounds', 'Silent co-study rooms', 'One invoice'],
  },
]

const DAYS = Array.from({ length: 84 }, (_, i) => ({
  data: `d-${i}`,
  rodadas: [0, 3, 5, 7, 2, 8, 0, 4, 6, 1][i % 10],
}))

export function Pricing({ setPagina }: { setPagina: (p: Pagina) => void }) {
  const [plan, setPlan] = useState('Term')
  return (
    <>
      <Section className="pt-40">
        <SectionHeading
          empilhado
          eyebrow="Pricing"
          titulo="Free while you're a student. Cheap if you're not."
          descricao="No trial countdown, no feature you'll hit a wall on mid-exam."
        />
        <div className="grid gap-3.5 md:grid-cols-3">
          {PLANS.map((p) => {
            const active = plan === p.name
            return (
              <Card
                key={p.name}
                variante={active ? 'elevated' : 'plain'}
                interativo
                onClick={() => setPlan(p.name)}
                className="p-8"
                style={active ? { border: '1px solid var(--color-gray-950)' } : undefined}
              >
                <div className="flex items-center justify-between">
                  <span className="display text-[19px] font-semibold leading-[1.28] text-gray-950">
                    {p.name}
                  </span>
                  {p.featured && <Badge tom="dark">Most chosen</Badge>}
                </div>
                <div className="display mt-5 text-[30px] font-semibold leading-[1.2] tracking-tight text-gray-950">
                  {p.price}
                </div>
                <div className="mt-1 text-xs text-gray-500">{p.note}</div>
                <ul className="mt-6 grid list-none gap-3 p-0">
                  {p.features.map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15px] leading-[1.55] text-gray-700">
                      <span className="text-violet-600">✓</span>
                      {x}
                    </li>
                  ))}
                </ul>
                <Botao
                  variante={active ? 'primary' : 'secondary'}
                  className="mt-8 w-full"
                  onClick={() => setPagina('Get started')}
                >
                  {`Choose ${p.name}`}
                </Botao>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section tom="subtle" apertada>
        <Card variante="plain" className="p-12">
          <blockquote className="display m-0 max-w-[28ch] text-pretty text-[30px] font-semibold leading-[1.28] tracking-tight text-gray-950">
            “I stopped studying for six hours and started studying for eight
            rounds. The second one actually happens.”
          </blockquote>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-10">
            <div className="text-[15px] text-gray-500">Marina Duarte · 3rd year, Chemistry</div>
            <div className="flex gap-16">
              <Stat valor="214" rotulo="Pomodoros last term" />
              <Stat valor="11" rotulo="Day streak" />
            </div>
          </div>
          <div className="mt-10">
            <StreakGrid celulas={DAYS} max={8} rotulo="Marina's term, one square per day" />
          </div>
        </Card>
        <div className="mt-10">
          <Botao tamanho="lg" seta onClick={() => setPagina('Get started')}>
            Start your first round
          </Botao>
        </div>
      </Section>
    </>
  )
}
