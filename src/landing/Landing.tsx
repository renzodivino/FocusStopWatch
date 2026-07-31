import { Ring } from '../components/Ring'
import { Heatmap } from '../components/Heatmap'
import { Dots } from '../components/Dots'

interface LandingProps {
  onComecar: () => void
}

const NAV = [
  { label: 'Início', href: '#inicio' },
  { label: 'Método', href: '#metodo' },
  { label: 'O que tem dentro', href: '#dentro' },
  { label: 'Registro', href: '#registro' },
]

const MOTIVOS = [
  {
    tag: 'Certeza',
    titulo: 'Você sabe exatamente o que vai fazer',
    texto:
      'Antes de começar, o bloco inteiro está na fila: quantas rodadas, quanto de foco, quanto de descanso. Nada de decidir no meio do caminho.',
  },
  {
    tag: 'Conforto',
    titulo: 'A tela trabalha a favor dos seus olhos',
    texto:
      'Durante a rodada a sala escurece: sobra um círculo, um número e mais nada. Horas de leitura sem uma tela gritando de volta.',
  },
  {
    tag: 'Atrito',
    titulo: 'Abre e começa. Sem configurar nada.',
    texto:
      'O método clássico já vem pronto: 25 de foco, 10 de pausa, 15 depois de quatro rodadas. O primeiro start está a um clique.',
  },
]

const PRESETS_DEMO = [
  { tag: 'Clássico', nome: 'Primeira rodada', linhas: ['25 min foco', '10 min pausa', '15 min longa'], ativo: true },
  { tag: 'Seu preset', nome: 'Véspera de prova', linhas: ['35 min foco', '5 min pausa', '20 min longa'], ativo: false },
  { tag: 'Seu preset', nome: 'Leitura pesada', linhas: ['45 min foco', '15 min pausa', '25 min longa'], ativo: false },
]

const FILA_DEMO = [
  { titulo: 'Ler Cap. 4 — Cinética', materia: 'Físico-Química', estimadas: 5, feitas: 2 },
  { titulo: 'Lista 7', materia: 'Álgebra Linear', estimadas: 3, feitas: 1 },
  { titulo: 'Relatório do lab', materia: 'Bioquímica', estimadas: 2, feitas: 0 },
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

const PASSOS = [
  {
    numero: '01',
    titulo: 'Escolha uma tarefa',
    texto: 'Uma por rodada. O resto espera na fila.',
  },
  {
    numero: '02',
    titulo: 'Trabalhe 25 minutos',
    texto: 'Se te interromperem, a rodada não conta. É a regra inteira.',
  },
  {
    numero: '03',
    titulo: 'Tire a pausa que você ganhou',
    texto: 'Dez minutos fora, quinze depois de quatro rodadas.',
  },
]

// padrão determinístico só para a vitrine da landing
function demoConstancia(): { data: string; rodadas: number }[] {
  const celulas: { data: string; rodadas: number }[] = []
  for (let i = 0; i < 84; i++) {
    const semente = (i * 37 + 11) % 17
    const fimDeSemana = i % 7 === 0 || i % 7 === 6
    let rodadas = 0
    if (semente > 12) rodadas = 5
    else if (semente > 9) rodadas = 3
    else if (semente > 6) rodadas = 2
    else if (semente > 3) rodadas = 1
    if (fimDeSemana && semente < 11) rodadas = 0
    celulas.push({ data: `demo-${i}`, rodadas })
  }
  return celulas
}

function BotaoPrimario({ children, onClick, claro = false }: { children: string; onClick?: () => void; claro?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={
        claro
          ? 'rounded bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white/85'
          : 'rounded bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink/85'
      }
    >
      {children}
    </button>
  )
}

export function Landing({ onComecar }: LandingProps) {
  return (
    <div id="inicio" className="bg-paper text-ink">
      {/* ===== Nav ===== */}
      <header className="sticky top-0 z-40 border-b border-ink-line bg-ink">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a href="#inicio" className="text-lg font-bold tracking-tight text-white">
            focus
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            onClick={onComecar}
            className="rounded-full border border-white/30 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            Começar a estudar
          </button>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="bg-ink px-6 pb-24 pt-20 text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Vinte e cinco minutos são suficientes para começar.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-mute sm:text-lg">
            Focus é um cronômetro Pomodoro para estudantes. Você monta a rodada,
            dá um nome a ela e deixa o anel discutir com a sua atenção.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <BotaoPrimario claro onClick={onComecar}>Começar uma rodada</BotaoPrimario>
            <a
              href="#metodo"
              className="rounded border border-white/25 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/60"
            >
              Como o método funciona ↗
            </a>
          </div>
          <p className="eyebrow mt-8 max-w-md text-white/40">
            Nada para configurar: 25 de foco, 10 de pausa, 15 depois de quatro
            rodadas. O clássico já vem pronto.
          </p>
          <div className="mt-14">
            <Ring
              size={300}
              stroke={8}
              progresso={1}
              trilha="stroke-white/10"
              preenchimento="stroke-white"
            >
              <span className="eyebrow text-white/45">Primeira rodada</span>
              <span className="digits mt-2 text-6xl font-medium text-white sm:text-7xl">
                25:00
              </span>
            </Ring>
          </div>
        </div>
      </section>

      {/* ===== Motivos ===== */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-mute">Por que isso</p>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Três motivos, nenhum deles sobre produtividade.
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-mute">
              Focus não promete que você vai estudar mais. Promete que você vai
              saber o que está fazendo enquanto estuda.
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {MOTIVOS.map((m) => (
              <article key={m.tag} className="rounded-lg border border-line bg-card p-7">
                <span className="eyebrow inline-block rounded-full border border-line px-3 py-1 text-mute">
                  {m.tag}
                </span>
                <h3 className="mt-5 text-lg font-semibold leading-snug">{m.titulo}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{m.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Presets ===== */}
      <section id="metodo" className="border-t border-line bg-card px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-mute">Você no controle</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Dê nome ao seu tempo.
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-mute">
              Monte o bloco, batize a rodada e salve. Na próxima vez você não
              decide nada — só aperta start.
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {PRESETS_DEMO.map((p) => (
              <article
                key={p.nome}
                className={`rounded-lg border p-7 ${
                  p.ativo ? 'border-ink bg-paper' : 'border-line bg-paper/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-mute">{p.tag}</span>
                  {p.ativo && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{p.nome}</h3>
                <ul className="digits mt-5 space-y-2 text-sm text-mute">
                  {p.linhas.map((linha) => (
                    <li key={linha} className="border-t border-line pt-2 first:border-t-0 first:pt-0">
                      {linha}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="digits mt-8 border-t border-line pt-5 text-center text-sm text-mute">
            <span className="eyebrow mr-3 text-faint">Selecionado</span>
            Primeira rodada — 4 rodadas de 25 min, 10 min de descanso, 15 min no
            fim. Clique no nome para editar.
          </p>
        </div>
      </section>

      {/* ===== Fila ===== */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-mute">Uma tarefa por rodada</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              A fila decide por você.
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-mute">
              Você estima cada tarefa em rodadas antes de sentar. Durante o foco
              não existe escolha a fazer — a próxima já está no topo da lista.
            </p>
          </div>
          <div className="mt-12 divide-y divide-line rounded-lg border border-line bg-card">
            {FILA_DEMO.map((t, i) => (
              <div key={t.titulo} className={`flex items-center gap-5 p-5 ${i > 0 ? 'opacity-60' : ''}`}>
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${i === 0 ? 'bg-ink' : 'border border-ink/30'}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{t.titulo}</p>
                  <p className="text-sm text-mute">{t.materia}</p>
                </div>
                <Dots total={t.estimadas} feitas={t.feitas} />
                <span className="digits w-10 text-right text-sm text-mute">
                  {t.feitas}/{t.estimadas}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href="#dentro"
              className="inline-block rounded border border-ink/25 px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              Ver as quatro regras
            </a>
          </div>
        </div>
      </section>

      {/* ===== Comparação ===== */}
      <section className="border-t border-line bg-card px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            O mesmo dia, com e sem um cronômetro.
          </h2>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <article className="rounded-lg border border-line bg-paper p-8">
              <p className="eyebrow text-mute">Sem Focus</p>
              <ul className="mt-6 space-y-4">
                {SEM_FOCUS.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-mute">
                    <span className="shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-lg bg-ink p-8 text-white">
              <p className="eyebrow text-white/45">Com Focus</p>
              <ul className="mt-6 space-y-4">
                {COM_FOCUS.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed">
                    <span className="shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ===== O que tem dentro ===== */}
      <section id="dentro" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            O que tem dentro
          </h2>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* 01 — O anel */}
            <article className="rounded-lg border border-line bg-card p-6">
              <div className="flex h-36 items-center justify-center rounded bg-paper">
                <Ring size={96} stroke={5} progresso={0.65} trilha="stroke-ink/10" preenchimento="stroke-ink">
                  <span className="digits text-sm font-medium">16:12</span>
                </Ring>
              </div>
              <p className="eyebrow mt-5 text-faint">01 · O anel</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">
                Um círculo, um número. Nada mais se mexe enquanto você trabalha.
              </p>
            </article>
            {/* 02 — Fila de estudo */}
            <article className="rounded-lg border border-line bg-card p-6">
              <div className="flex h-36 flex-col justify-center gap-2 rounded bg-paper px-5">
                {[1, 0.55, 0.3].map((op, i) => (
                  <div key={i} className="flex items-center gap-2" style={{ opacity: op }}>
                    <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                    <span className="h-1.5 flex-1 rounded-full bg-ink/25" />
                  </div>
                ))}
              </div>
              <p className="eyebrow mt-5 text-faint">02 · Fila de estudo</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">
                Estime cada tarefa em rodadas antes de começar. Uma por rodada —
                o resto espera na fila.
              </p>
            </article>
            {/* 03 — Quadro de constância */}
            <article className="rounded-lg border border-line bg-card p-6">
              <div className="flex h-36 items-center justify-center overflow-hidden rounded bg-paper">
                <div className="scale-[0.55]">
                  <Heatmap celulas={demoConstancia().slice(0, 49)} />
                </div>
              </div>
              <p className="eyebrow mt-5 text-faint">03 · Quadro de constância</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">
                Doze semanas de prova de que você apareceu.
              </p>
            </article>
            {/* 04 — Modo silencioso */}
            <article className="rounded-lg border border-line bg-card p-6">
              <div className="flex h-36 items-center justify-center rounded bg-ink">
                <span className="digits text-2xl font-medium text-white/90">25:00</span>
              </div>
              <p className="eyebrow mt-5 text-faint">04 · Modo silencioso</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">
                A sala escurece assim que a rodada começa. Se te interromperem, a
                rodada não conta — é a regra inteira.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Registro ===== */}
      <section id="registro" className="border-t border-line bg-card px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              O registro que não dá para discutir
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-mute">
              Cada rodada concluída escurece um quadrado. Um semestre inteiro
              vira uma única imagem — e os buracos ensinam tanto quanto as
              sequências.
            </p>
          </div>
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            <div className="text-center sm:text-left">
              <p className="digits text-6xl font-medium">214</p>
              <p className="eyebrow mt-3 text-mute">Rodadas no semestre</p>
            </div>
            <div className="text-center sm:text-left">
              <p className="digits text-6xl font-medium">11</p>
              <p className="eyebrow mt-3 text-mute">Dias seguidos</p>
            </div>
          </div>
          <div className="mt-12 overflow-x-auto rounded-lg border border-line bg-paper p-6">
            <Heatmap celulas={demoConstancia()} />
            <p className="eyebrow mt-5 text-faint">
              Doze semanas — quanto mais escuro, mais rodadas
            </p>
          </div>
        </div>
      </section>

      {/* ===== CTA final ===== */}
      <section className="bg-ink px-6 py-24 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow text-center text-white/40">Como funciona uma sessão</p>
          <h2 className="mt-4 text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Começa, trabalha, para. Depois repete.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {PASSOS.map((p) => (
              <div key={p.numero}>
                <p className="digits text-sm text-white/40">{p.numero}</p>
                <h3 className="mt-3 text-lg font-semibold">{p.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-mute">{p.texto}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <BotaoPrimario claro onClick={onComecar}>
              Criar minha primeira rodada
            </BotaoPrimario>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-ink-line bg-ink px-6 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <p className="text-lg font-bold tracking-tight">focus</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-mute">
              Um cronômetro Pomodoro para estudantes — 25 minutos de cada vez, o
              semestre inteiro.
            </p>
          </div>
          <div>
            <p className="eyebrow text-white/40">Produto</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-mute">
              {['Timer', 'Fila de estudo', 'Estatísticas', 'Ajustes'].map((item) => (
                <li key={item}>
                  <button onClick={onComecar} className="transition-colors hover:text-white">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-white/40">Método</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-mute">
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
            <p className="eyebrow text-white/40">Campus</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-mute">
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
        <p className="mx-auto mt-14 max-w-6xl border-t border-ink-line pt-6 text-xs text-white/35">
          © 2026 Focus. Feito para quem precisa ler 400 páginas até sexta.
        </p>
      </footer>
    </div>
  )
}
