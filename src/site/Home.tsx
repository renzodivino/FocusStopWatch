import type { Pagina } from './SiteShell'
import { Aneis, Azul, Doodle, Hl } from './decor'
import { Parallax } from './motion'
import { Chip } from './pecas'
import HeroGamificado from './Hero'
import { AppPreview } from './AppPreview'
import { EmUsoHoje } from './EmUsoHoje'
import { BentoSemana } from './BentoSemana'
import { ComparacaoCronometro } from './ComparacaoCronometro'
import { PresetsNomeados } from './PresetsNomeados'
import { ParaQuemPersonas } from './ParaQuemPersonas'
import { RegistroHeatmap } from './RegistroHeatmap'
import { QuemContaDepoimentos } from './QuemContaDepoimentos'
import { PerguntasFaq } from './PerguntasFaq'
import { CtaFinalBanner } from './CtaFinalBanner'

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







/* ---- Página Principal (Todas as 11 Seções do Design Oficial) ---- */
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

      {/* Seção 8 do PDF: O registro que não dá para discutir (Heatmap Multicolorido por Área) */}
      <RegistroHeatmap />

      {/* Seção 9 do PDF: Quem já conta em rodadas (Depoimentos 2x2) */}
      <QuemContaDepoimentos />

      {/* Seção 10 do PDF: Perguntas honestas (FAQ Accordion) */}
      <PerguntasFaq />

      {/* Seção 11 do PDF: CTA Final */}
      <CtaFinalBanner setPagina={setPagina} />
    </>
  )
}
