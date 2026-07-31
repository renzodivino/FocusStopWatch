import { useState } from 'react'
import { Section } from './Section'
import { SectionHeading } from '../components/SectionHeading'
import { Card } from '../components/Card'
import { InputDS, SelectDS, CheckboxDS } from '../components/Forms'
import { Botao } from '../components/Button'
import { Badge } from '../components/Badge'
import { Photo } from '../components/Photo'
import { GlassPanel } from '../components/GlassPanel'
import { TimerDial } from '../components/TimerDial'

export function Signup() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', course: 'Exact sciences', goal: '' })
  const [weekly, setWeekly] = useState(false)

  return (
    <Section className="pt-40">
      <SectionHeading
        empilhado
        eyebrow="Get started"
        titulo="Set your first dial."
        descricao="Free with a student email. It takes less time than deciding what to study."
      />
      <div className="grid items-stretch gap-3.5 lg:grid-cols-[1.1fr_0.9fr]">
        <Card variante="plain" className="p-10">
          {sent ? (
            <div className="grid justify-items-start gap-4 py-10">
              <Badge tom="accent">Account ready</Badge>
              <div className="display text-[30px] font-semibold leading-[1.28] tracking-tight text-gray-950">
                Your first round is waiting, {form.name || 'friend'}.
              </div>
              <p className="m-0 max-w-[42ch] text-[15px] leading-[1.55] text-gray-500">
                We sent the link to {form.email || 'your inbox'}. Twenty-five
                minutes, one task, phone face down.
              </p>
              <Botao variante="secondary" onClick={() => setSent(false)}>
                Back to the form
              </Botao>
            </div>
          ) : (
            <div className="grid gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <InputDS
                  rotulo="First name"
                  placeholder="Ana"
                  valor={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <InputDS
                  rotulo="Student email"
                  placeholder="ana@usp.br"
                  valor={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <SelectDS
                rotulo="What are you studying?"
                valor={form.course}
                onChange={(e) => setForm({ ...form, course: e.target.value })}
                opcoes={['Exact sciences', 'Life sciences', 'Humanities', 'Law', 'Medicine', 'Something else']}
              />
              <SelectDS
                rotulo="Daily goal"
                opcoes={['4 pomodoros · 1h40', '6 pomodoros · 2h30', '8 pomodoros · 3h20', '10 pomodoros · 4h10']}
              />
              <InputDS
                rotulo="What are you working towards?"
                multiline
                placeholder="Finals in November, thesis draft by March…"
                valor={form.goal}
                onChange={(e) => setForm({ ...form, goal: e.target.value })}
              />
              <CheckboxDS
                rotulo="Email me a weekly summary of my rounds"
                marcado={weekly}
                onChange={(e) => setWeekly(e.target.checked)}
              />
              <Botao tamanho="lg" seta onClick={() => setSent(true)}>
                Create my account
              </Botao>
            </div>
          )}
        </Card>

        <div className="relative min-h-[480px] overflow-hidden rounded-[22px]">
          <Photo
            src="/photos/signup.jpg"
            tom="accent"
            alt="Study desk at night"
            overlay="full"
            radius="22px"
            className="absolute inset-0 h-full"
            style={{ aspectRatio: 'auto' }}
          />
          <div className="absolute inset-0 grid place-items-center">
            <TimerDial restante={1500} total={1500} modo="focus" rodando={false} size={220} espessura={9} inverso rotulo="Ready" />
          </div>
          <GlassPanel className="absolute bottom-5 left-5 right-5">
            <div className="display text-[19px] font-semibold leading-[1.28]">
              Free for students, forever
            </div>
            <p className="mt-2 text-[13.5px] leading-[1.55] text-white/70">
              Verify with any university address. No card, no trial clock.
            </p>
          </GlassPanel>
        </div>
      </div>
    </Section>
  )
}
