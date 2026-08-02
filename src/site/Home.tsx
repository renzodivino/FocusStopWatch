import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import type { Pagina } from './SiteShell'
import { Section } from './Section'
import { TaskRow } from '../components/TaskRow'
import { Aneis, Azul, Doodle, Hl } from './decor'
import { Parallax, Reveal } from './motion'
import { AnelEstatico, Barras, CartaoPreset, Chip, Heatmap } from './pecas'

/* ---- Hero: painel azul-claro com anéis tracejados e doodles ---- */
function Hero({ setPagina }: { setPagina: (p: Pagina) => void }) {
  return (
    <section
      className="relative overflow-hidden rounded-[28px]"
      style={{ background: 'linear-gradient(180deg, var(--color-sky-100) 0%, #eff6f9 55%, var(--color-cream-50) 100%)' }}
    >
      <Aneis />
      {/* nove confetes em porcentagem — três cheios, o resto pequeno */}
      <Parallax forca={0.16} teto={110} className="absolute left-[8%] top-[16%] hidden md:block">
        <Doodle forma="plus" tamanho={46} />
      </Parallax>
      <Doodle forma="bola" tamanho={22} className="absolute left-[30%] top-[9%] hidden md:block" />
      <Doodle forma="fatia" cor="var(--color-grass-500)" tamanho={28} className="absolute right-[28%] top-[10%] hidden md:block" />
      <Parallax forca={0.19} teto={130} className="absolute right-[12%] top-[15%] hidden md:block">
        <Doodle forma="check" cor="var(--color-blue-600)" tamanho={44} />
      </Parallax>
      <Parallax forca={0.14} teto={104} className="absolute bottom-[30%] left-[4%] hidden md:block">
        <Doodle forma="fatia" cor="var(--color-sun-300)" tamanho={42} className="rotate-90" />
      </Parallax>
      <Parallax forca={0.18} teto={120} className="absolute bottom-[26%] right-[6%] hidden md:block">
        <Doodle forma="bola" cor="var(--color-rose-400)" tamanho={24} />
      </Parallax>
      <Doodle forma="pilula" cor="var(--color-sun-300)" tamanho={30} className="absolute left-[16%] top-[42%] hidden lg:block" />
      <Doodle forma="bola" cor="var(--color-blue-300)" tamanho={20} className="absolute right-[20%] top-[46%] hidden lg:block" />
      <Doodle forma="plus" cor="var(--color-rose-400)" tamanho={22} className="absolute bottom-[14%] left-[24%] hidden lg:block" />

      <div className="relative mx-auto max-w-[1180px] px-6 pb-16 pt-16 md:px-10 md:pt-20">
        <div className="mx-auto flex max-w-[1080px] flex-col items-center text-center">
          <button
            onClick={() => setPagina('Method')}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-gray-200 bg-white py-1.5 pl-4 pr-1.5 shadow-xs transition-shadow hover:shadow-s"
          >
            <span className="text-[13.5px] font-semibold text-gray-950">Focus 1.0 está no ar</span>
            <span className="inline-flex h-7 items-center rounded-full bg-sun-100 px-3 text-[12.5px] font-semibold text-gray-950">
              Ver o método →
            </span>
          </button>

          <h1
            className="headline mt-8 text-gray-950"
            style={{ fontSize: 'clamp(46px, 7.4vw, 104px)', lineHeight: 0.98, letterSpacing: '-0.05em' }}
          >
            Onde estudante
            <br />
            <Hl>termina</Hl> <Azul>o que começa</Azul>
          </h1>
          <p className="mt-6 max-w-[52ch] text-pretty text-[16px] leading-[1.6] text-gray-600 md:text-[17px]">
            Focus é um cronômetro Pomodoro para estudantes. Você monta a rodada,
            dá um nome a ela e deixa o anel discutir com a sua atenção.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setPagina('Get started')}
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-gray-950 px-7 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-gray-800 active:scale-[0.985]"
            >
              Começar agora
            </button>
            <button
              onClick={() => setPagina('Method')}
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white px-7 text-[15px] font-semibold text-gray-950 shadow-xs transition-colors duration-150 hover:bg-gray-50 active:scale-[0.985]"
            >
              Ver o método
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-gray-500">
            <span>Grátis com e-mail acadêmico</span>
            <span aria-hidden="true">·</span>
            <span>Sem cartão</span>
            <span aria-hidden="true">·</span>
            <span>Funciona no navegador</span>
          </div>
        </div>

        {/* cartões flutuantes sobre os anéis — inclinação leve + parallax */}
        <div className="mt-14 grid items-start gap-4 md:grid-cols-3">
          <Parallax forca={0.08} teto={96}>
            <div className="rounded-[18px] border border-gray-200 bg-white p-5 shadow-l md:-rotate-2">
              <div className="eyebrow text-gray-500">O método</div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Chip tom="blue">25 foco</Chip>
                <Chip>10 pausa</Chip>
                <Chip tom="dark">15 longa</Chip>
              </div>
              <p className="mt-3 text-[13.5px] text-gray-600">Quatro rodadas, depois a longa.</p>
            </div>
          </Parallax>
          <Parallax forca={0.1} teto={110}>
            <div className="rounded-[18px] bg-sun-100 p-5 shadow-l md:translate-y-3 md:rotate-1">
              <div className="flex items-center gap-2 text-[15px] font-bold text-gray-950">
                <span className="text-grass-500">✓</span> A regra
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.5]" style={{ color: 'var(--color-sun-900)' }}>
                Se te interromperem, a rodada não conta. É a regra inteira.
              </p>
            </div>
          </Parallax>
          <Parallax forca={0.09} teto={100}>
            <div className="rounded-[18px] bg-mint-100 p-5 shadow-l md:rotate-2">
              <div className="eyebrow text-gray-500">Uma por rodada</div>
              <div className="mt-1.5 text-[15px] font-bold text-gray-950">O resto espera na fila</div>
              <div className="mt-3 flex items-center gap-2">
                <span className="h-1.5 w-14 rounded-full bg-gray-950" />
                <span className="h-1.5 flex-1 rounded-full bg-gray-300/70" />
                <span className="h-1.5 flex-1 rounded-full bg-gray-300/70" />
                <span className="text-sm text-grass-500">✓</span>
              </div>
            </div>
          </Parallax>
        </div>
      </div>
    </section>
  )
}

/* ---- Mockup de navegador: timer + fila ---- */
function MockupNavegador() {
  return (
    <div className="mx-auto max-w-[1000px] overflow-hidden rounded-[20px] border border-gray-200 bg-white shadow-l">
      <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-3">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-gray-200" />
          ))}
        </span>
        <span className="text-[12.5px] text-gray-400">focus.study/timer</span>
      </div>
      <div className="grid items-center gap-10 px-8 py-10 md:grid-cols-[auto_1fr] md:px-14">
        <div className="justify-self-center">
          <AnelEstatico rotulo="Foco · Rodada 2 de 4" tempo="14:02" size={250} fracao={0.56} />
        </div>
        <div className="grid gap-3">
          <TaskRow titulo="Ler Cap. 4 — Cinética" materia="Físico-Química" feitas={2} estimadas={4} ativa />
          <TaskRow titulo="Lista 7" materia="Álgebra Linear" feitas={1} estimadas={3} />
        </div>
      </div>
    </div>
  )
}

/* ---- Prova social ---- */
const UNIVERSIDADES = ['USP', 'UNICAMP', 'UFRJ', 'PUC', 'UFMG', 'UNESP', 'UFPE', 'UNB', 'MACKENZIE', 'INSPER', 'UFRGS', 'FGV']

function ProvaSocial() {
  return (
    <Section apertada>
      <Reveal className="mx-auto max-w-[640px] text-center">
        <div className="eyebrow text-gray-500">Em uso hoje</div>
        <p className="mt-5 text-pretty text-[17px] leading-[1.6] text-gray-600">
          Começou num grupo de estudo de três pessoas e virou rotina em doze
          cidades. Nenhuma delas precisou de treinamento — o método é de 1987 e
          a tela tem um botão.
        </p>
      </Reveal>
      <div className="mx-auto mt-10 grid max-w-[820px] grid-cols-3 gap-x-6 gap-y-6 text-center sm:grid-cols-6">
        {UNIVERSIDADES.map((u) => (
          <span key={u} className="display text-[15px] font-bold uppercase tracking-[0.06em] text-gray-600">
            {u}
          </span>
        ))}
      </div>
    </Section>
  )
}

/* ---- Números do método ---- */
const NUMEROS = [
  { valor: '1987', legenda: 'Ano em que Francesco Cirillo cronometrou o primeiro bloco' },
  { valor: '25 min', legenda: 'O tamanho de rodada que virou padrão e nunca mudou' },
  { valor: '1 tarefa', legenda: 'O que cabe em uma rodada, por definição' },
]

function NumerosDoMetodo() {
  return (
    <Section apertada>
      <div className="grid gap-10 border-t border-gray-200 pt-14 md:grid-cols-3">
        {NUMEROS.map((n) => (
          <div key={n.valor} className="text-center">
            <div className="headline text-[40px] text-gray-950">{n.valor}</div>
            <p className="mx-auto mt-3 max-w-[24ch] text-[14px] leading-[1.5] text-gray-500">{n.legenda}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ---- Bento: tudo que um semestre precisa ---- */
type TileTom = 'sunSoft' | 'branco' | 'sunForte' | 'mint' | 'creme' | 'sky'

const TILE_TONS: Record<TileTom, string> = {
  sunSoft: 'bg-sun-100',
  branco: 'border border-gray-200 bg-white',
  sunForte: 'bg-sun-300',
  mint: 'bg-mint-100',
  creme: 'bg-cream-100',
  sky: 'bg-sky-100',
}

function Tile({
  tom,
  tag,
  titulo,
  corpo,
  extra,
}: {
  tom: TileTom
  tag: string
  titulo: string
  corpo: string
  extra?: React.ReactNode
}) {
  return (
    <div className={`flex flex-col rounded-[20px] p-7 ${TILE_TONS[tom]}`}>
      <span className="inline-flex h-7 items-center self-start rounded-full bg-white/85 px-3 text-xs font-semibold text-gray-700 shadow-xs">
        {tag}
      </span>
      <h3 className="display mt-4 text-pretty text-[20px] font-bold leading-[1.2] tracking-[-0.02em] text-gray-950">
        {titulo}
      </h3>
      <p className="mt-2.5 text-pretty text-[14px] leading-[1.55] text-gray-600">{corpo}</p>
      {extra && <div className="mt-auto pt-6">{extra}</div>}
    </div>
  )
}

function BentoSemestre() {
  return (
    <Section>
      <Reveal className="mx-auto max-w-[720px] text-center">
        <h2 className="headline text-[34px] text-gray-950 md:text-[44px]">
          Tudo que um
          <br />
          <Hl>semestre</Hl> precisa
        </h2>
        <p className="mx-auto mt-5 max-w-[44ch] text-pretty text-[16px] leading-[1.6] text-gray-600">
          Focus não promete que você vai estudar mais. Promete que você vai
          saber o que está fazendo enquanto estuda.
        </p>
      </Reveal>
      <div className="mt-12 grid items-start gap-4 md:grid-cols-3">
        <Tile
          tom="sunSoft"
          tag="Foco"
          titulo="Um anel, um número"
          corpo="Nada mais se mexe enquanto você trabalha. Sem badge, sem contador piscando, sem cor além do anel esvaziando."
          extra={<Barras total={4} feitas={2} rotulo="2/4" />}
        />
        <Tile
          tom="branco"
          tag="Fila"
          titulo="Uma tarefa por rodada"
          corpo="O resto espera na lista, estimado em rodadas. Durante o foco não existe escolha a fazer — a próxima já está no topo."
        />
        <Tile
          tom="sunForte"
          tag="Registro"
          titulo="Doze semanas"
          corpo="Cada rodada concluída escurece um quadrado. Um semestre inteiro vira uma imagem, e os buracos ensinam tanto quanto as sequências."
          extra={<Heatmap semanas={10} linhas={3} celula={9} />}
        />
        <Tile
          tom="mint"
          tag="Silêncio"
          titulo="A sala escurece"
          corpo="O app inteiro apaga quando a rodada começa, e volta quando ela termina."
        />
        <Tile
          tom="branco"
          tag="Presets"
          titulo="Rodadas com nome"
          corpo="Batize o bloco e salve para a próxima."
        />
        <Tile
          tom="creme"
          tag="Números"
          titulo="Tempo por matéria"
          corpo="Onde o semestre foi, sem autoengano."
        />
      </div>
    </Section>
  )
}

/* ---- Com e sem Focus: toggle ---- */
const SEM_FOCUS = [
  '"Vou estudar a tarde toda" — e a tarde vira duas horas picadas',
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

function ComESem() {
  const [comFocus, setComFocus] = useState(true)
  return (
    <Section tom="cream">
      <div className="mx-auto max-w-[720px] text-center">
        <h2 className="headline text-[34px] text-gray-950 md:text-[44px]">
          O mesmo dia, com e sem
          <br />
          <Hl>um cronômetro</Hl>
        </h2>
        <div className="mt-8 inline-flex rounded-full border border-gray-200 bg-white p-1.5 shadow-s">
          {[
            { rotulo: 'Sem Focus', valor: false },
            { rotulo: 'Com Focus', valor: true },
          ].map((op) => (
            <button
              key={op.rotulo}
              onClick={() => setComFocus(op.valor)}
              className={`h-10 cursor-pointer rounded-full px-6 text-[14px] font-semibold transition-colors duration-150 ${
                comFocus === op.valor ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-950'
              }`}
            >
              {op.rotulo}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[860px]">
        {comFocus ? (
          <div className="rounded-[24px] bg-gray-900 p-10 text-white md:p-12">
            <ul className="grid list-none gap-5 p-0">
              {COM_FOCUS.map((x) => (
                <li key={x} className="flex gap-3 text-[15.5px] leading-[1.5] text-white/90">
                  <span className="text-blue-400">✓</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="rounded-[24px] border border-gray-200 bg-white p-10 md:p-12">
            <ul className="grid list-none gap-5 p-0">
              {SEM_FOCUS.map((x) => (
                <li key={x} className="flex gap-3 text-[15.5px] leading-[1.5] text-gray-500">
                  <span className="text-gray-400">—</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  )
}

/* ---- Presets nomeados ---- */
const PRESETS = [
  { nome: 'Primeira rodada', eyebrow: 'Clássico', foco: 25, pausa: 10, longa: 15, rodadas: 4 },
  { nome: 'Véspera de prova', eyebrow: 'Seu preset', foco: 50, pausa: 10, longa: 30, rodadas: 3 },
  { nome: 'Leitura pesada', eyebrow: 'Seu preset', foco: 45, pausa: 15, longa: 25, rodadas: 2 },
  { nome: 'Revisão rápida', eyebrow: 'Seu preset', foco: 15, pausa: 5, longa: 10, rodadas: 6 },
]

function PresetsNomeados() {
  const [sel, setSel] = useState(0)
  const p = PRESETS[sel]
  return (
    <Section>
      <Reveal className="mx-auto max-w-[640px] text-center">
        <h2 className="headline text-[34px] text-gray-950 md:text-[44px]">Dê nome ao seu tempo</h2>
        <p className="mt-5 text-pretty text-[15.5px] leading-[1.6] text-gray-600">
          Monte o bloco, batize a rodada e salve. Na próxima vez você não decide
          nada — só aperta start. Dar nome parece detalhe, mas é o que
          transforma "vou estudar" em "vou fazer a primeira rodada", e uma
          dessas frases você consegue começar.
        </p>
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-[980px] items-center gap-12 md:grid-cols-2">
        <div className="grid justify-items-start gap-3">
          {PRESETS.map((x, i) => (
            <button
              key={x.nome}
              onClick={() => setSel(i)}
              className={`headline cursor-pointer text-left text-[30px] transition-colors duration-150 md:text-[38px] ${
                i === sel ? 'text-gray-950' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {x.nome}
            </button>
          ))}
        </div>
        <CartaoPreset
          eyebrow={p.eyebrow}
          nome={p.nome}
          foco={p.foco}
          pausa={p.pausa}
          longa={p.longa}
          rodadas={p.rodadas}
        />
      </div>
    </Section>
  )
}

/* ---- Para quem é ---- */
const PERFIS: { tom: TileTom; tag: string; titulo: string; corpo: string }[] = [
  {
    tom: 'sunForte',
    tag: 'Vestibular',
    titulo: 'Você estuda muito e rende pouco',
    corpo:
      'Oito horas na cadeira não são oito horas de estudo. Focus mede o que aconteceu de verdade, e o número no fim do dia costuma ser menor do que você imaginava — que é exatamente a informação que faltava.',
  },
  {
    tom: 'branco',
    tag: 'Graduação',
    titulo: 'A matéria acumula mais rápido do que você lê',
    corpo:
      'Estime cada leitura em rodadas antes da semana começar. Quando a lista não cabe, você descobre na segunda e não na véspera da prova.',
  },
  {
    tom: 'sky',
    tag: 'TCC e pós',
    titulo: 'Escrever exige blocos longos',
    corpo:
      'Rodadas de 45 ou 50 minutos com pausas de 15. Salve como preset, dê o nome do capítulo, e a sessão de amanhã começa sem negociação interna.',
  },
]

function ParaQuem() {
  return (
    <Section apertada>
      <Reveal className="mx-auto max-w-[640px] text-center">
        <h2 className="headline text-[34px] text-gray-950 md:text-[44px]">
          Para quem <Hl>é</Hl>
        </h2>
        <p className="mt-5 text-pretty text-[15.5px] leading-[1.6] text-gray-600">
          Três situações diferentes, o mesmo problema: o tempo passa e você não
          sabe onde ele foi.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {PERFIS.map((c) => (
          <Tile key={c.tag} tom={c.tom} tag={c.tag} titulo={c.titulo} corpo={c.corpo} />
        ))}
      </div>
    </Section>
  )
}

/* ---- O registro ---- */
const LEGENDA = [
  { rotulo: 'Quadrado claro:', texto: 'você abriu o app e não terminou nenhuma rodada' },
  { rotulo: 'Quadrado escuro:', texto: 'seis rodadas ou mais — um dia cheio' },
  { rotulo: 'Coluna vazia:', texto: 'uma semana que o seu calendário derrubou, e vale saber qual' },
]

function Registro() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="headline text-[34px] text-gray-950 md:text-[40px]">
            O registro que não
            <br />
            dá para discutir
          </h2>
          <p className="mt-5 max-w-[46ch] text-pretty text-[15.5px] leading-[1.6] text-gray-600">
            Cada rodada concluída escurece um quadrado. Um semestre inteiro vira
            uma única imagem — e os buracos ensinam tanto quanto as sequências.
          </p>
          <div className="mt-8 flex gap-14">
            <div>
              <div className="headline text-[36px] text-gray-950">214</div>
              <div className="mt-1 text-[13.5px] text-gray-500">Rodadas no semestre</div>
            </div>
            <div>
              <div className="headline text-[36px] text-gray-950">11</div>
              <div className="mt-1 text-[13.5px] text-gray-500">Dias seguidos</div>
            </div>
          </div>
          <dl className="mt-8 grid gap-2.5">
            {LEGENDA.map((l) => (
              <div key={l.rotulo} className="text-[13.5px] leading-[1.5]">
                <dt className="inline font-bold text-gray-950">{l.rotulo}</dt>{' '}
                <dd className="inline text-gray-600">{l.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[20px] border border-gray-200 bg-white p-8 shadow-m">
          <Heatmap rotulo="Últimas 12 semanas · quanto mais escuro, mais rodadas" />
        </div>
      </div>
    </Section>
  )
}

/* ---- Depoimentos ---- */
const DEPOIMENTOS = [
  {
    texto:
      'Parei de estudar por seis horas e comecei a estudar por oito rodadas. A segunda realmente acontece.',
    nome: 'Marina Duarte',
    papel: '3° ano, Química · São Paulo',
    classes: 'bg-cream-100 border border-gray-200 text-gray-950',
    papelClasses: 'text-gray-500',
  },
  {
    texto:
      'A parte difícil sempre foi começar. Vinte e cinco minutos é curto o bastante para eu não conseguir inventar desculpa.',
    nome: 'Téo Amaral',
    papel: 'Vestibulando · Curitiba',
    classes: 'bg-sun-100 text-gray-950',
    papelClasses: 'text-gray-500',
  },
  {
    texto:
      'Escrevi a dissertação em rodadas de cinquenta minutos, quatro por dia. O quadro de constância foi a única coisa que me convenceu de que eu estava avançando.',
    nome: 'Júlia Sanches',
    papel: 'Mestrado em História · Recife',
    classes: 'bg-gray-950 text-white',
    papelClasses: 'text-white/60',
  },
]

function Depoimentos() {
  return (
    <Section tom="cream">
      <Reveal className="mx-auto max-w-[640px] text-center">
        <h2 className="headline text-[34px] text-gray-950 md:text-[44px]">
          Quem já conta
          <br />
          em rodadas
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {DEPOIMENTOS.map((d) => (
          <figure key={d.nome} className={`m-0 flex h-full flex-col rounded-[20px] p-8 ${d.classes}`}>
            <blockquote className="display m-0 text-pretty text-[17px] font-semibold leading-[1.45] tracking-[-0.01em]">
              {d.texto}
            </blockquote>
            <figcaption className="mt-auto pt-8">
              <div className="text-[14px] font-bold">{d.nome}</div>
              <div className={`mt-0.5 text-[12.5px] ${d.papelClasses}`}>{d.papel}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}

/* ---- FAQ ---- */
const FAQ = [
  {
    q: 'E se eu for interrompido no meio da rodada?',
    a: 'A rodada não conta. Anote a distração numa linha, termine o tempo e resolva na pausa. A regra parece severa, mas o objetivo dela não é punir — é te mostrar quantas interrupções o seu dia realmente tem, o que costuma ser uma surpresa desagradável na primeira semana e uma informação útil na terceira.',
  },
  {
    q: 'Vinte e cinco minutos é pouco para mim.',
    a: 'Então mude. O clássico é o padrão, não uma regra: existem presets de 45 e 50 minutos, e quem escreve TCC quase sempre usa esses. O que não muda é a estrutura — bloco de foco, pausa curta, pausa longa depois de quatro rodadas.',
  },
  {
    q: 'Preciso pagar para usar?',
    a: 'Não. Com e-mail acadêmico o timer, a fila de estudo e o quadro de constância são gratuitos, sem contagem regressiva de teste e sem recurso que trava no meio da prova. O plano pago existe para estatísticas do semestre inteiro e para grupos.',
  },
  {
    q: 'Funciona se eu estudo em grupo?',
    a: 'Sim. Uma sala silenciosa compartilha só o cronômetro e as rodadas concluídas de cada pessoa — não há chat, câmera ou microfone. A ideia é a companhia da biblioteca, não uma reunião.',
  },
  {
    q: 'Perco meu histórico se eu parar por um mês?',
    a: 'Não. O quadro de constância guarda o semestre inteiro, buracos incluídos. Os buracos são parte do dado: eles mostram quais semanas do calendário te derrubam, e isso vale tanto quanto uma sequência longa.',
  },
  {
    q: 'Isso não é só um cronômetro que já tem no celular?',
    a: 'Um cronômetro conta o tempo. Focus conta rodadas por tarefa, guarda o bloco com nome, escurece a tela durante o foco e transforma o semestre em uma imagem. A diferença não é medir — é lembrar.',
  },
]

function ItemFaq({
  pergunta,
  resposta,
  ativa,
  onToggle,
}: {
  pergunta: string
  resposta: string
  ativa: boolean
  onToggle: () => void
}) {
  const corpoRef = useRef<HTMLDivElement>(null)
  const [altura, setAltura] = useState(0)
  useEffect(() => {
    if (corpoRef.current) setAltura(corpoRef.current.scrollHeight)
  }, [ativa])
  return (
    <div className="border-t border-gray-200 py-6 last:border-b">
      <button
        onClick={onToggle}
        aria-expanded={ativa}
        className="flex w-full cursor-pointer items-center justify-between gap-6 text-left"
      >
        <span className="display text-[19px] font-bold tracking-[-0.02em] text-gray-950">
          {pergunta}
        </span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-[220ms] ${
            ativa ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-700'
          }`}
        >
          <Plus
            size={15}
            strokeWidth={2.5}
            className={`transition-transform duration-[220ms] ease-[var(--ease-standard)] ${
              ativa ? 'rotate-45' : ''
            }`}
          />
        </span>
      </button>
      <div
        ref={corpoRef}
        className="overflow-hidden transition-all duration-[420ms] ease-[var(--ease-out-soft)]"
        style={{ maxHeight: ativa ? altura : 0, opacity: ativa ? 1 : 0 }}
      >
        <p className="mt-4 max-w-[62ch] text-pretty text-[15.5px] leading-[1.65] text-gray-600">
          {resposta}
        </p>
      </div>
    </div>
  )
}

function Perguntas() {
  const [aberta, setAberta] = useState(0)
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-[300px_1fr] md:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <Reveal>
            <h2 className="headline text-[34px] text-gray-950 md:text-[40px]">
              Perguntas
              <br />
              <Hl>honestas</Hl>
            </h2>
            <p className="mt-5 text-pretty text-[15px] leading-[1.6] text-gray-600">
              As que a gente mais ouve, respondidas sem rodeio. Se a sua não está
              aqui, escreva para{' '}
              <a href="mailto:hello@focus.study" className="font-semibold text-blue-600 hover:underline">
                hello@focus.study
              </a>
              .
            </p>
          </Reveal>
        </div>
        <div>
          {FAQ.map((item, i) => (
            <ItemFaq
              key={item.q}
              pergunta={item.q}
              resposta={item.a}
              ativa={i === aberta}
              onToggle={() => setAberta(i === aberta ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---- CTA final: painel azul com doodles de contorno ---- */
function CtaFinal({ setPagina }: { setPagina: (p: Pagina) => void }) {
  return (
    <Section tom="blue" className="text-center">
      <Doodle forma="plus" contorno tamanho={54} className="absolute left-[7%] top-[14%] hidden md:block" />
      <Doodle forma="fatia" cor="var(--color-sun-300)" contorno tamanho={48} className="absolute right-[6%] top-[10%] hidden -rotate-12 md:block" />
      <Doodle forma="bola" cor="var(--color-rose-400)" contorno tamanho={26} className="absolute bottom-[18%] left-[16%] hidden md:block" />
      <Doodle forma="pilula" cor="var(--color-sun-300)" contorno tamanho={58} className="absolute bottom-[8%] right-[13%] hidden md:block" />
      <h2 className="headline mx-auto max-w-[16ch] text-[38px] text-white md:text-[56px]">
        Comece a primeira rodada hoje
      </h2>
      <p className="mx-auto mt-5 max-w-[40ch] text-pretty text-[15.5px] leading-[1.6] text-white">
        Grátis com e-mail de estudante. Leva menos tempo do que decidir o que
        estudar.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setPagina('Get started')}
          className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold text-gray-950 transition-colors duration-150 hover:bg-white/90 active:scale-[0.985]"
        >
          Criar minha conta
        </button>
        <button
          onClick={() => setPagina('Pricing')}
          className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full border border-white/40 px-7 text-[15px] font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10 active:scale-[0.985]"
        >
          Ver planos
        </button>
      </div>
    </Section>
  )
}

/* ---- Página ---- */
export function Home({ setPagina }: { setPagina: (p: Pagina) => void }) {
  return (
    <>
      <Hero setPagina={setPagina} />
      <Reveal className="mt-16">
        <MockupNavegador />
      </Reveal>
      <ProvaSocial />
      <NumerosDoMetodo />
      <BentoSemestre />
      <ComESem />
      <PresetsNomeados />
      <ParaQuem />
      <Registro />
      <Depoimentos />
      <Perguntas />
      <CtaFinal setPagina={setPagina} />
    </>
  )
}
