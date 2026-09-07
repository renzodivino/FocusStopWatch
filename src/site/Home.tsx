import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import type { Pagina } from './SiteShell'
import { Section } from './Section'
import { Aneis, Azul, Doodle, Hl } from './decor'
import { Parallax, Reveal } from './motion'
import { Chip, Heatmap } from './pecas'
import HeroGamificado from './Hero'
import { AppPreview } from './AppPreview'
import { EmUsoHoje } from './EmUsoHoje'
import { BentoSemana } from './BentoSemana'
import { ComparacaoCronometro } from './ComparacaoCronometro'
import { PresetsNomeados } from './PresetsNomeados'
import { ParaQuemPersonas } from './ParaQuemPersonas'

/* ---- Hero anterior: painel azul-claro com anéis tracejados e doodles (mantido para revisão visual) ---- */
export function HeroAntigo({ setPagina }: { setPagina: (p: Pagina) => void }) {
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
      {/* Novo Hero Gamificado (Direção A: Progresso Mensurável) */}
      <HeroGamificado setPagina={setPagina} />
      {/* Hero anterior mantido comentado para comparação/revisão:
      <HeroAntigo setPagina={setPagina} />
      */}
      {/* Seção 1 do PDF: App Preview com mostrador 14:02 e tarefas */}
      <AppPreview />

      {/* Seção 2 e 3 do PDF: Em uso hoje, estatísticas, integrações e números do método */}
      <EmUsoHoje />
      {/* Seção 4 do PDF: Bento grid com 6 cards */}
      <BentoSemana />

      {/* Seção 5 do PDF: Comparação interativa com/sem cronômetro */}
      <ComparacaoCronometro />
      {/* Seção 6 do PDF: Presets com nome */}
      <PresetsNomeados />

      {/* Seção 7 do PDF: Para quem é (4 Personas) */}
      <ParaQuemPersonas />
      <Registro />
      <Depoimentos />
      <Perguntas />
      <CtaFinal setPagina={setPagina} />
    </>
  )
}
