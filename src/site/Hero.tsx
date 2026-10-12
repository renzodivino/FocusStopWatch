import type { Pagina } from './SiteShell'
import { Reveal, Parallax } from './motion'

interface HeroProps {
  setPagina?: (p: Pagina) => void
}

export default function Hero({ setPagina }: HeroProps) {
  return (
    <section
      className="relative overflow-hidden rounded-[32px] md:rounded-[40px] px-6 pt-16 pb-28 text-center text-white md:pt-24 md:pb-36"
      style={{
        backgroundColor: '#0c0d12',
        backgroundImage:
          'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(46, 91, 255, 0.12), transparent 75%), radial-gradient(rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px)',
        backgroundSize: '100% 100%, 26px 26px',
      }}
    >
      {/* Doodles geométricos fiéis à slice_01 */}

      {/* 1. Arco azul no topo esquerdo */}
      <Parallax forca={0.14} teto={90} className="pointer-events-none absolute left-[4%] top-[12%] hidden md:block select-none">
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
          <path
            d="M95 55A40 40 0 1 0 55 95"
            stroke="#3b82f6"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </Parallax>

      {/* 2. Diamante/quadrado amarelo rotacionado no meio esquerdo */}
      <Parallax forca={0.18} teto={110} className="pointer-events-none absolute left-[8%] top-[54%] hidden md:block select-none">
        <div
          className="h-9 w-9 rounded-[10px] bg-[#f5ba42] shadow-lg shadow-[#f5ba42]/20"
          style={{ transform: 'rotate(45deg)' }}
        />
      </Parallax>

      {/* 3. Plus amarelo no canto inferior esquerdo */}
      <Parallax forca={0.12} teto={80} className="pointer-events-none absolute bottom-[10%] left-[5%] hidden md:block select-none">
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
          <path
            d="M22 6V38M6 22H38"
            stroke="#f5ba42"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
      </Parallax>

      {/* 4. Círculo pontilhado no topo direito */}
      <Parallax forca={0.16} teto={100} className="pointer-events-none absolute right-[7%] top-[10%] hidden md:block select-none">
        <svg width="84" height="84" viewBox="0 0 84 84" fill="none">
          <circle
            cx="42"
            cy="42"
            r="38"
            stroke="#374151"
            strokeWidth="2.5"
            strokeDasharray="4 6"
          />
        </svg>
      </Parallax>

      {/* 5. Squircle laranja no meio direito */}
      <Parallax forca={0.19} teto={120} className="pointer-events-none absolute right-[8%] top-[50%] hidden md:block select-none">
        <div
          className="h-10 w-10 rounded-[14px] border-[3px] border-[#ea580c]"
          style={{ transform: 'rotate(12deg)' }}
        />
      </Parallax>

      {/* 6. Checkmark verde no canto inferior direito */}
      <Parallax forca={0.15} teto={95} className="pointer-events-none absolute bottom-[14%] right-[10%] hidden md:block select-none">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path
            d="M10 21L17 28L31 12"
            stroke="#10b981"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Parallax>

      {/* 7. Círculo sólido verde menta próximo à borda direita */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[6%] right-[4%] hidden lg:block select-none"
      >
        <span className="block h-7 w-7 rounded-full bg-[#6ee7b7]" />
      </div>

      {/* Conteúdo Central */}
      <div className="relative z-10 mx-auto max-w-[1080px]">
        <Reveal>
          {/* Eyebrow / Kicker */}
          <div className="font-mono text-[12px] font-bold tracking-[0.22em] text-[#60a5fa] uppercase md:text-[13px]">
            FOCO, MEDIDO.
          </div>

          {/* Headline Monumental */}
          <h1
            className="headline mx-auto mt-6 max-w-[20ch] text-white"
            style={{
              fontSize: 'clamp(38px, 6.4vw, 76px)',
              lineHeight: 1.08,
              letterSpacing: '-0.045em',
            }}
          >
            25 minutos de
            <br />
            cada vez. O que
            <br />
            for que você está
            <br />
            <span className="text-[#4e82f7]">construindo.</span>
          </h1>

          {/* Subhead */}
          <p className="mx-auto mt-7 max-w-[54ch] text-pretty text-[16.5px] leading-[1.65] text-gray-400 md:text-[18px]">
            Estudo, código, treino, xadrez — o Focus transforma cada bloco de
            atenção em um número que você pode ver.
          </p>

          {/* Botões de Ação */}
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <button
              onClick={() => setPagina?.('Get started')}
              className="inline-flex h-13 cursor-pointer items-center justify-center rounded-full bg-[#2e5bff] px-8 text-[15px] font-bold text-white shadow-lg shadow-blue-600/30 transition-all duration-150 hover:bg-[#254edb] hover:scale-[1.02] active:scale-[0.985]"
            >
              Começar a focar
            </button>
            <button
              onClick={() => setPagina?.('Method')}
              className="inline-flex h-13 cursor-pointer items-center justify-center rounded-full border border-gray-700/80 bg-[#16181f] px-8 text-[15px] font-bold text-white transition-all duration-150 hover:border-gray-500 hover:bg-[#1f222b] active:scale-[0.985]"
            >
              Ver como funciona
            </button>
          </div>

          {/* Microcopy de confiança */}
          <p className="mt-6 text-[13px] text-gray-500 md:text-[13.5px]">
            Grátis pra começar · sem cartão · o Modo Silencioso continua silencioso
          </p>
        </Reveal>
      </div>
    </section>
  )
}
