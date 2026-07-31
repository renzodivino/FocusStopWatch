import { useState } from 'react'
import type { Pagina } from './SiteShell'
import { Section } from './Section'
import { SectionHeading } from '../components/SectionHeading'
import { Card } from '../components/Card'
import { StreakGrid } from '../components/StreakGrid'
import { TaskRow } from '../components/TaskRow'
import { PresetCard } from '../components/PresetCard'
import { StepList } from '../components/StepList'
import { Photo } from '../components/Photo'
import { Botao, IconeBotao } from '../components/Button'
import { Badge } from '../components/Badge'
import { Stat } from '../components/Stat'

/* ---- Bloco 1: por que usar — conforto, acesso, certeza ---- */
type Accent = 'focus' | 'short' | 'long'

const REASONS: { tag: string; title: string; body: string; accent: Accent }[] = [
  {
    tag: 'Certeza',
    title: 'Você sabe exatamente o que vai fazer',
    body: 'Antes de começar, o bloco inteiro está na tela: quantas rodadas, quanto tempo de foco, quanto de descanso. Nada de decidir no meio do caminho.',
    accent: 'focus',
  },
  {
    tag: 'Conforto',
    title: 'A tela trabalha a favor dos seus olhos',
    body: 'Durante o foco a sala escurece, notificações somem e só o anel continua se movendo. Três horas de estudo não deveriam custar uma dor de cabeça.',
    accent: 'long',
  },
  {
    tag: 'Acesso',
    title: 'Abre e começa. Sem configurar nada.',
    body: 'O método clássico já vem pronto. Sem cadastro para testar, sem tutorial de dez telas, sem plano grátis com contagem regressiva.',
    accent: 'short',
  },
]

const ACCENTS: Record<Accent, { pill: string; barra: string }> = {
  focus: { pill: 'bg-violet-50 text-violet-700', barra: 'var(--session-focus)' },
  short: { pill: 'bg-gray-100 text-gray-700', barra: 'var(--session-short)' },
  long: { pill: 'bg-gray-950 text-white', barra: 'var(--session-long)' },
}

function ReasonCard({ tag, title, body, accent }: (typeof REASONS)[number]) {
  const a = ACCENTS[accent]
  return (
    <Card variante="plain" interativo className="flex h-full flex-col p-8">
      <span
        className={`inline-flex h-7 items-center self-start rounded-full px-3 text-xs font-medium ${a.pill}`}
      >
        {tag}
      </span>
      <h3 className="display mt-6 text-pretty text-[19px] font-semibold leading-[1.28] tracking-tight text-gray-950">
        {title}
      </h3>
      <p className="mt-3 text-pretty text-[15px] leading-[1.55] text-gray-500">{body}</p>
      <span className="mt-auto block pt-8">
        <span className="block h-1 w-14 rounded-full" style={{ background: a.barra }} />
      </span>
    </Card>
  )
}

/* ---- Bloco 2: o anel do hero, como no PDF — estático, só o círculo e o número ---- */
function HeroDial({ size = 300 }: { size?: number }) {
  const stroke = 6
  const r = (size - stroke) / 2
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true" className="block">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#fff"
          strokeWidth={stroke}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span className="eyebrow text-white/70">Primeira rodada</span>
        <span
          className="digits font-medium text-white"
          style={{ fontSize: Math.round(size * 0.24), lineHeight: 1 }}
        >
          25:00
        </span>
      </div>
    </div>
  )
}

function CenteredHero({ setPagina }: { setPagina: (p: Pagina) => void }) {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-gray-950 text-white">
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 46% at 50% 30%, rgba(255,255,255,.09), rgba(255,255,255,0) 72%)',
        }}
      />
      <div className="relative flex flex-col items-center gap-16 px-12 pb-20 pt-36">
        <div className="mx-auto max-w-[860px] text-center">
          <h1
            className="display m-0 text-balance font-medium text-white"
            style={{ fontSize: 'clamp(48px, 5.6vw, 80px)', lineHeight: 1.06, letterSpacing: '-0.03em' }}
          >
            Vinte e cinco minutos são suficientes para começar.
          </h1>
          <p className="mx-auto mt-5 max-w-[56ch] text-pretty text-[17px] leading-[1.55] text-white/70">
            Focus é um cronômetro Pomodoro para estudantes. Você monta a rodada,
            dá um nome a ela e deixa o anel discutir com a sua atenção.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setPagina('Get started')}
              className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-white px-6 text-[15px] font-medium text-gray-950 transition-colors duration-150 hover:bg-white/85 active:scale-[0.985]"
            >
              Começar uma rodada
            </button>
            <button
              onClick={() => setPagina('Method')}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-transparent px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:border-white/60 active:scale-[0.985]"
            >
              Como o método funciona ↗
            </button>
          </div>
          <p className="mx-auto mt-10 max-w-[52ch] text-[15px] text-white/70">
            Nada para configurar: 25 de foco, 10 de pausa, 15 depois de quatro
            rodadas. O clássico já vem pronto.
          </p>
        </div>
        <HeroDial />
      </div>
    </section>
  )
}

/* ---- Bloco 3: presets nomeados, editáveis ---- */
const SEED_PRESETS = [
  { id: 1, name: 'Primeira rodada', focus: 25, short: 10, long: 15, rounds: 4, owner: 'Clássico' },
  { id: 2, name: 'Véspera de prova', focus: 50, short: 10, long: 30, rounds: 3, owner: 'Seu preset' },
  { id: 3, name: 'Leitura pesada', focus: 45, short: 15, long: 25, rounds: 2, owner: 'Seu preset' },
]

function PresetSection() {
  const [presets, setPresets] = useState(SEED_PRESETS)
  const [sel, setSel] = useState(1)
  const chosen = presets.find((p) => p.id === sel) ?? presets[0]
  return (
    <Section tom="subtle" apertada>
      <SectionHeading
        empilhado
        className="mx-auto mb-8 max-w-[760px] !items-center text-center"
        eyebrow="Você no controle"
        titulo="Dê nome ao seu tempo."
        descricao="Monte o bloco, batize a rodada e salve. Na próxima vez você não decide nada — só aperta start."
      />
      <div className="grid gap-3.5 md:grid-cols-3">
        {presets.map((p) => (
          <PresetCard
            key={p.id}
            nome={p.name}
            dono={p.owner}
            foco={p.focus}
            pausa={p.short}
            longa={p.long}
            rodadas={p.rounds}
            editavel={p.id !== 1}
            selecionado={p.id === sel}
            onSelect={() => setSel(p.id)}
            onRename={(n) => setPresets((ps) => ps.map((x) => (x.id === p.id ? { ...x, name: n } : x)))}
          />
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Badge tom="accent">Selecionado</Badge>
        <span className="text-[15px] text-gray-700">
          <strong className="font-semibold">{chosen.name}</strong> — {chosen.rounds} rodadas de{' '}
          {chosen.focus} min, {chosen.short} min de descanso, {chosen.long} min no fim.
        </span>
        <span className="text-xs text-gray-500">Clique no nome para editar.</span>
      </div>
    </Section>
  )
}

/* ---- Bloco 4: antes / depois ---- */
function BeforeAfter() {
  return (
    <Section apertada>
      <SectionHeading
        empilhado
        className="mx-auto max-w-[860px] !items-center text-center"
        eyebrow="A diferença"
        titulo="O mesmo dia, com e sem um cronômetro."
      />
      <div className="grid gap-3.5 md:grid-cols-2">
        <Card variante="sunken" className="h-full p-10">
          <div className="eyebrow text-gray-500">Sem Focus</div>
          <ul className="mt-6 grid list-none gap-4 p-0">
            {['"Vou estudar a tarde toda" — e a tarde toda vira duas horas picadas',
              'Abre o material, abre o celular, perde o fio',
              'No fim do dia você não sabe se rendeu',
              'Culpa no domingo à noite'].map((x) => (
              <li key={x} className="flex gap-3 text-[15px] leading-[1.55] text-gray-500">
                <span className="text-gray-400">—</span>
                {x}
              </li>
            ))}
          </ul>
        </Card>
        <Card variante="inverse" className="h-full p-10">
          <div className="eyebrow text-white/50">Com Focus</div>
          <ul className="mt-6 grid list-none gap-4 p-0">
            {['Oito rodadas planejadas antes de sentar',
              'Uma tarefa por rodada — o resto espera na fila',
              'O contador fecha o dia por você: 6 de 8',
              'O quadro de constância mostra o mês inteiro'].map((x) => (
              <li key={x} className="flex gap-3 text-[15px] leading-[1.55] text-white/70">
                <span className="text-violet-300">✓</span>
                {x}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  )
}

/* ---- Página ---- */
const FEATURES = [
  { index: '01', title: 'O anel', description: 'Um círculo, um número. Nada mais se mexe enquanto você trabalha.', image: '/photos/anel.jpg' },
  { index: '02', title: 'Fila de estudo', description: 'Estime cada tarefa em rodadas antes de começar.', image: '/photos/fila.jpg' },
  { index: '03', title: 'Quadro de constância', description: 'Doze semanas de prova de que você apareceu.', image: '/photos/constancia.jpg' },
  { index: '04', title: 'Modo silencioso', description: 'A sala escurece assim que a rodada começa.', image: '/photos/silencioso.jpg' },
]

const DAYS = Array.from({ length: 84 }, (_, i) => ({
  data: `d-${i}`,
  rodadas: [0, 2, 4, 6, 3, 8, 0, 5, 1, 7, 4, 0][i % 12],
}))

export function Home({ setPagina }: { setPagina: (p: Pagina) => void }) {
  const [slide, setSlide] = useState(0)
  const feats = FEATURES.slice(slide).concat(FEATURES.slice(0, slide))
  return (
    <>
      <CenteredHero setPagina={setPagina} />

      <Section>
        <SectionHeading
          empilhado
          className="mx-auto mb-8 max-w-[860px] !items-center text-center"
          eyebrow="Por que usar"
          titulo="Três motivos, nenhum deles sobre produtividade."
          descricao="Focus não promete que você vai estudar mais. Promete que você vai saber o que está fazendo enquanto estuda."
        />
        <div className="grid gap-3.5 md:grid-cols-3">
          {REASONS.map((r) => (
            <ReasonCard key={r.tag} {...r} />
          ))}
        </div>
      </Section>

      <PresetSection />

      <Section>
        <div className="mx-auto max-w-[860px] text-center">
          <SectionHeading
            empilhado
            className="mb-6 !items-center text-center"
            eyebrow="Uma tarefa por rodada"
            titulo="A fila decide por você."
            descricao="Você estima cada tarefa em rodadas antes de sentar. Durante o foco não existe escolha a fazer — a próxima já está no topo da lista."
          />
          <Botao variante="secondary" onClick={() => setPagina('Method')}>
            Ver as quatro regras
          </Botao>
        </div>
        <Card variante="plain" className="mx-auto mt-10 max-w-[760px] text-left">
          <div className="grid gap-3">
            <TaskRow titulo="Ler Cap. 4 — Cinética" materia="Físico-Química" feitas={2} estimadas={4} ativa />
            <TaskRow titulo="Lista 7" materia="Álgebra Linear" feitas={1} estimadas={3} />
            <TaskRow titulo="Relatório de lab" materia="Biologia II" feitas={2} estimadas={2} concluida />
          </div>
        </Card>
      </Section>

      <BeforeAfter />

      <Section tom="subtle" apertada>
        <SectionHeading
          empilhado
          className="!items-center text-center"
          titulo="O que tem dentro"
          acoes={
            <div className="flex gap-2">
              <IconeBotao rotulo="Previous" onClick={() => setSlide((slide + 3) % 4)}>
                ←
              </IconeBotao>
              <IconeBotao variante="solid" rotulo="Next" onClick={() => setSlide((slide + 1) % 4)}>
                →
              </IconeBotao>
            </div>
          }
        />
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {feats.map((s) => (
            <a key={s.title} href="#" className="group block text-inherit no-underline" onClick={(e) => e.preventDefault()}>
              <Photo src={s.image} alt={s.title} ratio="1 / 1" zoom />
              <h3 className="display mt-4 text-[19px] font-semibold leading-[1.28] tracking-tight text-gray-950 underline-offset-[3px] group-hover:underline">
                {s.index} · {s.title}
              </h3>
              <p className="mt-2 max-w-[34ch] text-pretty text-[13.5px] leading-[1.55] text-gray-500">
                {s.description}
              </p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-[860px] text-center">
          <SectionHeading
            empilhado
            className="mb-8 !items-center text-center"
            titulo="O registro que não dá para discutir"
            descricao="Cada rodada concluída escurece um quadrado. Um semestre inteiro vira uma única imagem — e os buracos ensinam tanto quanto as sequências."
          />
          <div className="flex justify-center gap-16">
            <Stat valor="214" rotulo="Rodadas no semestre" />
            <Stat valor="11" rotulo="Dias seguidos" />
          </div>
        </div>
        <Card variante="plain" className="mx-auto mt-10 max-w-[760px] p-8">
          <StreakGrid celulas={DAYS} max={8} rotulo="Últimas 12 semanas · quanto mais escuro, mais rodadas" />
        </Card>
      </Section>

      <Section tom="inverse" apertada>
        <SectionHeading
          inverso
          empilhado
          className="mx-auto mb-12 max-w-[860px] !items-center text-center"
          eyebrow="Como funciona uma sessão"
          titulo="Começa, trabalha, para. Depois repete."
        />
        <StepList
          inverso
          passos={[
            { titulo: 'Escolha uma tarefa', descricao: 'Uma por rodada. O resto espera na fila.' },
            { titulo: 'Trabalhe 25 minutos', descricao: 'Se te interromperem, a rodada não conta. É a regra inteira.' },
            { titulo: 'Tire a pausa que você ganhou', descricao: 'Dez minutos fora, trinta depois de quatro rodadas.' },
          ]}
        />
        <div className="mt-12 text-center">
          <Botao variante="accent" tamanho="lg" seta onClick={() => setPagina('Get started')}>
            Criar minha primeira rodada
          </Botao>
        </div>
      </Section>
    </>
  )
}
