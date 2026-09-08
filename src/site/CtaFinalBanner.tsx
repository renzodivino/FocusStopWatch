import type { Pagina } from './SiteShell'
import { Reveal } from './motion'

export function CtaFinalBanner({ setPagina }: { setPagina: (p: Pagina) => void }) {
  return (
    <section className="px-3 pb-8 md:px-4">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[32px] bg-[#2e5bff] px-6 py-14 text-center text-white md:px-12 md:py-20 shadow-xl">
        {/* Doodles geométricos fiéis à slice_11 */}
        {/* Plus amarelo à esquerda */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] top-[26%] hidden md:block select-none"
          style={{ transform: 'rotate(14deg)' }}
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path
              d="M24 8V40M8 24H40"
              stroke="#f5ba42"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Bola laranja no canto inferior esquerdo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[22%] left-[14%] hidden md:block select-none"
        >
          <span className="block h-6 w-6 rounded-full bg-[#ea580c]" />
        </div>

        {/* Quadrado creme inclinado à direita */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[10%] top-[24%] hidden md:block select-none"
          style={{ transform: 'rotate(22deg)' }}
        >
          <div className="h-11 w-11 rounded-[14px] bg-[#fbf1dc]" />
        </div>

        {/* Conteúdo */}
        <Reveal>
          <h2
            className="headline mx-auto max-w-[18ch] text-white"
            style={{ fontSize: 'clamp(34px, 5vw, 54px)', lineHeight: 1.05 }}
          >
            Comece a primeira rodada hoje
          </h2>

          <p className="mx-auto mt-4 max-w-[48ch] text-pretty text-[16px] leading-[1.6] text-white/90 md:text-[17.5px]">
            Grátis pra começar, sem cartão. Escolhe suas áreas no cadastro e o painel se monta em volta delas.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <button
              onClick={() => setPagina('Get started')}
              className="inline-flex h-13 cursor-pointer items-center justify-center rounded-full bg-white px-8 text-[15px] font-bold text-gray-950 shadow-sm transition-all duration-150 hover:bg-white/90 hover:scale-[1.02] active:scale-[0.985]"
            >
              Criar minha conta
            </button>
            <button
              onClick={() => setPagina('Pricing')}
              className="inline-flex h-13 cursor-pointer items-center justify-center rounded-full border border-white/40 px-8 text-[15px] font-bold text-white transition-all duration-150 hover:border-white hover:bg-white/10 active:scale-[0.985]"
            >
              Ver planos
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
