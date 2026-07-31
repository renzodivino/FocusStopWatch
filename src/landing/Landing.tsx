import { useEffect, useState } from 'react'
import { TimerDial } from '../components/TimerDial'
import { StreakGrid } from '../components/StreakGrid'
import { TaskRow } from '../components/TaskRow'
import { PresetCard } from '../components/PresetCard'
import { StepList } from '../components/StepList'
import { Botao, IconeBotao } from '../components/Button'
import { Badge } from '../components/Badge'
import { Stat } from '../components/Stat'

interface LandingProps {
  onComecar: () => void
}

const NAV = [
  { label: 'Início', href: '#inicio' },
  { label: 'Método', href: '#metodo' },
  { label: 'O que tem dentro', href: '#dentro' },
  { label: 'Registro', href: '#registro' },
]

type Accent = 'focus' | 'short' | 'long'

const MOTIVOS: { tag: string; titulo: string; texto: string; accent: Accent }[] = [
  {
    tag: 'Certeza',
    titulo: 'Você sabe exatamente o que vai fazer',
    texto:
      'Antes de começar, o bloco inteiro está na tela: quantas rodadas, quanto tempo de foco, quanto de descanso. Nada de decidir no meio do caminho.',
    accent: 'focus',
  },
  {
    tag: 'Conforto',
    titulo: 'A tela trabalha a favor dos seus olhos',
    texto:
      'Durante o foco a sala escurece, notificações somem e só o anel continua se movendo. Três horas de estudo não deveriam custar uma dor de cabeça.',
    accent: 'long',
  },
  {
    tag: 'Acesso',
    titulo: 'Abre e começa. Sem configurar nada.',
    texto:
      'O método clássico já vem pronto. Sem cadastro para testar, sem tutorial de dez telas, sem plano grátis com contagem regressiva.',
    accent: 'short',
  },
]

const ACCENTS: Record<Accent, { pill: string; barra: string }> = {
  focus: { pill: 'bg-violet-50 text-violet-700', barra: 'var(--session-focus)' },
  short: { pill: 'bg-gray-100 text-gray-700', barra: 'var(--session-short)' },
  long: { pill: 'bg-gray-950 text-white', barra: 'var(--session-long)' },
}

const SEED_PRESETS = [
  { id: 1, nome: 'Primeira rodada', foco: 25, pausa: 10, longa: 15, rodadas: 4, dono: 'Clássico' },
  { id: 2, nome: 'Véspera de prova', foco: 50, pausa: 10, longa: 30, rodadas: 3, dono: 'Seu preset' },
  { id: 3, nome: 'Leitura pesada', foco: 45, pausa: 15, longa: 25, rodadas: 2, dono: 'Seu preset' },
]

const SEM_FOCUS = [
  '"Vou estudar a tarde toda" — e a tarde toda vira duas horas picadas',
  'Abre o material, abre o celular, perde o fio',
  'No fim do dia você não sabe se rendeu',
  'Culpa no domingo à noite',
]

const COM_FOCUS = [
  'Oito rodadas planejadas antes de sentar',
  'Uma tarefa por rodada — o resto espera na fila',
  'O contador fecha o dia por você: 6 de 8',
  'O quadro de constância mostra o mês inteiro',
]

const FEATURES = [
  { indice: '01', titulo: 'O anel', texto: 'Um círculo, um número. Nada mais se mexe enquanto você trabalha.' },
  { indice: '02', titulo: 'Fila de estudo', texto: 'Estime cada tarefa em rodadas antes de começar.' },
  { indice: '03', titulo: 'Quadro de constância', texto: 'Doze semanas de prova de que você apareceu.' },
  { indice: '04', titulo: 'Modo silencioso', texto: 'A sala escurece assim que a rodada começa.' },
]

const PASSOS = [
  { titulo: 'Escolha uma tarefa', descricao: 'Uma por rodada. O resto espera na fila.' },
  { titulo: 'Trabalhe 25 minutos', descricao: 'Se te interromperem, a rodada não conta. É a regra inteira.' },
  { titulo: 'Tire a pausa que você ganhou', descricao: 'Dez minutos fora, trinta depois de quatro rodadas.' },
]

// padrão determinístico só para a vitrine da landing
const DIAS_DEMO = Array.from({ length: 84 }, (_, i) => ({
  data: `demo-${i}`,
  rodadas: [0, 2, 4, 6, 3, 8, 0, 5, 1, 7, 4, 0][i % 12],
}))

/** Dial vivo do hero: conta 25:00 em loop, com ponteiros decorativos por trás. */
function LiveDial({ size = 300 }: { size?: number }) {
  const [restante, setRestante] = useState(1500)
  useEffect(() => {
    const id = setInterval(() => setRestante((r) => (r > 0 ? r - 1 : 1500)), 1000)
    return () => clearInterval(id)
  }, [])
  const espessura = 11
  const c = size / 2
  const compHora = size * 0.17
  const compMin = size * 0.29

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <TimerDial
        restante={restante}
        total={1500}
        modo="focus"
        rodando
        size={size}
        espessura={espessura}
        inverso
        rotulo="Primeira rodada"
      />
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {Array.from({ length: 12 }, (_, i) => {
          const a = ((i * 30 - 90) * Math.PI) / 180
          const r1 = c - espessura * 2.4
          const r2 = r1 - (i % 3 === 0 ? 10 : 5)
          return (
            <line
              key={i}
              x1={c + r1 * Math.cos(a)}
              y1={c + r1 * Math.sin(a)}
              x2={c + r2 * Math.cos(a)}
              y2={c + r2 * Math.sin(a)}
              stroke="rgba(255,255,255,.28)"
              strokeWidth={i % 3 === 0 ? 2 : 1}
              strokeLinecap="round"
            />
          )
        })}
        <g className="hand-hour" style={{ transformOrigin: `${c}px ${c}px` }}>
          <line x1={c} y1={c + compHora * 0.22} x2={c} y2={c - compHora}
            stroke="rgba(255,255,255,.85)" strokeWidth={4.5} strokeLinecap="round" />
        </g>
        <g className="hand-min" style={{ transformOrigin: `${c}px ${c}px` }}>
          <line x1={c} y1={c + compMin * 0.2} x2={c} y2={c - compMin}
            stroke="rgba(255,255,255,.6)" strokeWidth={2.5} strokeLinecap="round" />
        </g>
        <circle cx={c} cy={c} r={4} fill="#fff" />
      </svg>
    </div>
  )
}

function SectionHeading({
  eyebrow,
  titulo,
  descricao,
  inverso = false,
}: {
  eyebrow?: string
  titulo: string
  descricao?: string
  inverso?: boolean
}) {
  return (
    <div className="mx-auto max-w-[760px] text-center">
      {eyebrow && (
        <p className={`eyebrow ${inverso ? 'text-white/50' : 'text-gray-500'}`}>{eyebrow}</p>
      )}
      <h2
        className={`display mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-[40px] sm:leading-[1.18] ${
          inverso ? 'text-white' : 'text-gray-950'
        }`}
      >
        {titulo}
      </h2>
      {descricao && (
        <p
          className={`mx-auto mt-4 max-w-[56ch] text-pretty leading-relaxed ${
            inverso ? 'text-white/70' : 'text-gray-500'
          }`}
        >
          {descricao}
        </p>
      )}
    </div>
  )
}

export function Landing({ onComecar }: LandingProps) {
  const [presets, setPresets] = useState(SEED_PRESETS)
  const [selecionado, setSelecionado] = useState(1)
  const [slide, setSlide] = useState(0)

  const escolhido = presets.find((p) => p.id === selecionado) ?? presets[0]
  const features = FEATURES.slice(slide).concat(FEATURES.slice(0, slide))

  return (
    <div id="inicio" className="min-h-screen bg-gray-25 p-4">
      {/* ===== Nav pill de vidro ===== */}
      <div className="sticky top-4 z-40">
        <header className="flex items-center justify-between rounded-full border border-white/[0.14] bg-gray-950/[0.42] px-3 py-2 backdrop-blur-lg">
          <a href="#inicio" className="flex items-center gap-2.5 pl-3">
            <span
              className="h-[22px] w-[22px] -rotate-45 rounded-full border-[3px] border-white"
              style={{ borderTopColor: 'transparent' }}
            />
            <span className="display text-[17px] font-semibold tracking-tight text-white">focus</span>
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-[13.5px] font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Botao variante="glass" tamanho="sm" seta onClick={onComecar}>
            Começar a estudar
          </Botao>
        </header>
      </div>

      <div className="mx-auto max-w-[1180px]">
        {/* ===== Hero ===== */}
        <section className="relative -mt-14 overflow-hidden rounded-[32px] bg-gray-950 text-white">
          <span
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(58% 46% at 50% 30%, rgba(255,255,255,.09), rgba(255,255,255,0) 72%)',
            }}
          />
          <div className="relative flex flex-col items-center gap-16 px-7 pb-20 pt-36 sm:px-12">
            <div className="mx-auto max-w-[860px] text-center">
              <h1
                className="display mx-auto text-balance font-medium text-white"
                style={{ fontSize: 'clamp(48px, 5.6vw, 80px)', lineHeight: 1.06 }}
              >
                Vinte e cinco minutos são suficientes para começar.
              </h1>
              <p className="mx-auto mt-5 max-w-[56ch] text-pretty text-[17px] leading-relaxed text-white/70">
                Focus é um cronômetro Pomodoro para estudantes. Você monta a
                rodada, dá um nome a ela e deixa o anel discutir com a sua
                atenção.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Botao variante="glass" tamanho="lg" seta onClick={onComecar}>
                  Começar uma rodada
                </Botao>
                <Botao
                  variante="glass"
                  tamanho="lg"
                  onClick={() => document.getElementById('metodo')?.scrollIntoView()}
                >
                  Como o método funciona
                </Botao>
              </div>
              <p className="mx-auto mt-10 max-w-[52ch] text-[15px] text-white/70">
                Nada para configurar: 25 de foco, 10 de pausa, 15 depois de
                quatro rodadas. O clássico já vem pronto.
              </p>
            </div>
            <LiveDial />
          </div>
        </section>

        {/* ===== Motivos ===== */}
        <section className="py-24">
          <SectionHeading
            eyebrow="Por que usar"
            titulo="Três motivos, nenhum deles sobre produtividade."
            descricao="Focus não promete que você vai estudar mais. Promete que você vai saber o que está fazendo enquanto estuda."
          />
          <div className="mt-8 grid gap-3.5 md:grid-cols-3">
            {MOTIVOS.map((m) => (
              <article
                key={m.tag}
                className="flex flex-col rounded-[22px] border border-gray-200 bg-white p-8 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-m"
              >
                <span
                  className={`inline-flex h-7 items-center self-start rounded-full px-3 text-xs font-medium ${ACCENTS[m.accent].pill}`}
                >
                  {m.tag}
                </span>
                <h3 className="display mt-6 text-pretty text-[19px] font-semibold leading-snug text-gray-950">
                  {m.titulo}
                </h3>
                <p className="mt-3 flex-1 text-pretty text-[15px] leading-relaxed text-gray-500">
                  {m.texto}
                </p>
                <span className="mt-8 block">
                  <span
                    className="block h-1 w-14 rounded-full"
                    style={{ background: ACCENTS[m.accent].barra }}
                  />
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* ===== Presets ===== */}
        <section id="metodo" className="rounded-[32px] bg-gray-50 px-7 py-16 sm:px-12">
          <SectionHeading
            eyebrow="Você no controle"
            titulo="Dê nome ao seu tempo."
            descricao="Monte o bloco, batize a rodada e salve. Na próxima vez você não decide nada — só aperta start."
          />
          <div className="mt-8 grid gap-3.5 md:grid-cols-3">
            {presets.map((p) => (
              <PresetCard
                key={p.id}
                nome={p.nome}
                dono={p.dono}
                foco={p.foco}
                pausa={p.pausa}
                longa={p.longa}
                rodadas={p.rodadas}
                selecionado={p.id === selecionado}
                editavel={p.id !== 1}
                onSelect={() => setSelecionado(p.id)}
                onRename={(nome) =>
                  setPresets((ps) => ps.map((x) => (x.id === p.id ? { ...x, nome } : x)))
                }
              />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Badge tom="accent">Selecionado</Badge>
            <span className="text-[15px] text-gray-700">
              <strong className="font-semibold text-gray-950">{escolhido.nome}</strong> —{' '}
              {escolhido.rodadas} rodadas de {escolhido.foco} min, {escolhido.pausa} min de
              descanso, {escolhido.longa} min no fim.
            </span>
            <span className="text-xs text-gray-500">Clique no nome para editar.</span>
          </div>
        </section>

        {/* ===== Fila ===== */}
        <section className="py-24">
          <SectionHeading
            eyebrow="Uma tarefa por rodada"
            titulo="A fila decide por você."
            descricao="Você estima cada tarefa em rodadas antes de sentar. Durante o foco não existe escolha a fazer — a próxima já está no topo da lista."
          />
          <div className="mt-6 text-center">
            <Botao
              variante="secondary"
              onClick={() => document.getElementById('dentro')?.scrollIntoView()}
            >
              Ver as quatro regras
            </Botao>
          </div>
          <div className="mx-auto mt-10 grid max-w-[760px] gap-3 rounded-[22px] border border-gray-200 bg-white p-6 text-left shadow-xs">
            <TaskRow titulo="Ler Cap. 4 — Cinética" materia="Físico-Química" feitas={2} estimadas={4} ativa />
            <TaskRow titulo="Lista 7" materia="Álgebra Linear" feitas={1} estimadas={3} />
            <TaskRow titulo="Relatório de lab" materia="Biologia II" feitas={2} estimadas={2} concluida />
          </div>
        </section>

        {/* ===== A diferença ===== */}
        <section className="pb-24">
          <SectionHeading eyebrow="A diferença" titulo="O mesmo dia, com e sem um cronômetro." />
          <div className="mt-8 grid gap-3.5 md:grid-cols-2">
            <article className="rounded-[22px] bg-gray-100 p-10">
              <p className="eyebrow text-gray-500">Sem Focus</p>
              <ul className="mt-6 grid gap-4">
                {SEM_FOCUS.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-gray-500">
                    <span className="shrink-0 text-gray-400">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-[22px] bg-gray-900 p-10 text-white">
              <p className="eyebrow text-white/50">Com Focus</p>
              <ul className="mt-6 grid gap-4">
                {COM_FOCUS.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-white/70">
                    <span className="shrink-0 text-violet-300">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* ===== O que tem dentro ===== */}
        <section id="dentro" className="rounded-[32px] bg-gray-50 px-7 py-16 sm:px-12">
          <SectionHeading titulo="O que tem dentro" />
          <div className="mt-6 flex items-center justify-center gap-2">
            <IconeBotao rotulo="Anterior" onClick={() => setSlide((slide + 3) % 4)}>
              ←
            </IconeBotao>
            <IconeBotao variante="solid" rotulo="Próximo" onClick={() => setSlide((slide + 1) % 4)}>
              →
            </IconeBotao>
          </div>
          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <article key={f.indice}>
                <div
                  className="flex h-44 items-center justify-center rounded-2xl"
                  style={{ background: 'var(--photo-fallback)' }}
                >
                  <span className="eyebrow text-gray-600/60">Foto</span>
                </div>
                <p className="display mt-5 text-[15px] font-semibold text-gray-950">
                  {f.indice} · {f.titulo}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-gray-500">{f.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ===== Registro ===== */}
        <section id="registro" className="py-24">
          <SectionHeading
            titulo="O registro que não dá para discutir"
            descricao="Cada rodada concluída escurece um quadrado. Um semestre inteiro vira uma única imagem — e os buracos ensinam tanto quanto as sequências."
          />
          <div className="mt-8 flex justify-center gap-16 text-center">
            <Stat valor="214" rotulo="Rodadas no semestre" />
            <Stat valor="11" rotulo="Dias seguidos" />
          </div>
          <div className="mx-auto mt-10 max-w-[760px] overflow-x-auto rounded-[22px] border border-gray-200 bg-white p-8 shadow-xs">
            <StreakGrid
              celulas={DIAS_DEMO}
              max={8}
              rotulo="Últimas 12 semanas · quanto mais escuro, mais rodadas"
            />
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="rounded-[32px] bg-gray-950 px-7 py-16 text-white sm:px-12">
          <SectionHeading
            inverso
            eyebrow="Como funciona uma sessão"
            titulo="Começa, trabalha, para. Depois repete."
          />
          <div className="mx-auto mt-12 max-w-[900px]">
            <StepList passos={PASSOS} inverso />
          </div>
          <div className="mt-12 text-center">
            <Botao variante="accent" tamanho="lg" seta onClick={onComecar}>
              Criar minha primeira rodada
            </Botao>
          </div>
        </section>

        {/* ===== Footer ===== */}
        <footer className="mt-4 rounded-[32px] bg-gray-950 px-7 py-14 text-white sm:px-12">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  className="h-[22px] w-[22px] -rotate-45 rounded-full border-[3px] border-violet-500"
                  style={{ borderTopColor: 'transparent' }}
                />
                <span className="display text-[17px] font-semibold tracking-tight">focus</span>
              </div>
              <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-white/70">
                Um cronômetro Pomodoro para estudantes — 25 minutos de cada
                vez, o semestre inteiro.
              </p>
            </div>
            <div>
              <p className="eyebrow text-white/50">Produto</p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/70">
                {['Timer', 'Fila de estudo', 'Estatísticas', 'Ajustes'].map((item) => (
                  <li key={item}>
                    <button onClick={onComecar} className="cursor-pointer transition-colors hover:text-white">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-white/50">Método</p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/70">
                {['O que é Pomodoro', 'Para época de provas', 'Para escrever a tese', 'Pesquisa'].map(
                  (item) => (
                    <li key={item}>
                      <a href="#metodo" className="transition-colors hover:text-white">
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-white/50">Campus</p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/70">
                <li>Grátis para estudantes</li>
                <li>Para grupos de estudo</li>
                <li>
                  <a href="mailto:hello@focus.study" className="transition-colors hover:text-white">
                    hello@focus.study
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-12 border-t border-white/[0.14] pt-6 text-xs text-white/50">
            © 2026 Focus. Feito para quem precisa ler 400 páginas até sexta.
          </p>
        </footer>
      </div>
    </div>
  )
}
