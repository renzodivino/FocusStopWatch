import type { ReactNode } from 'react'
import { LogoAnel } from './decor'
import { useLenis } from './motion'

export type Pagina = 'Home' | 'Method' | 'Pricing' | 'Get started' | 'Login'

export const PAGINAS: Pagina[] = ['Home', 'Method', 'Pricing', 'Get started']

const ROTULOS: Record<Pagina, string> = {
  Home: 'Produto',
  Method: 'Método',
  Pricing: 'Planos',
  'Get started': 'Começar',
  Login: 'Entrar',
}

interface SiteShellProps {
  pagina: Pagina
  setPagina: (p: Pagina) => void
  onComecar: () => void
  children: ReactNode
}

export function SiteShell({ pagina, setPagina, onComecar, children }: SiteShellProps) {
  useLenis()
  return (
    <div className="min-h-screen">
      {/* pílula de navegação flutuante */}
      <div className="fixed inset-x-0 top-[18px] z-40 px-4">
        <header
          className="mx-auto flex h-[68px] max-w-[1080px] items-center justify-between gap-4 rounded-full border border-white/10 pl-6 pr-3 shadow-2xl transition-all duration-300"
          style={{ background: 'rgba(15, 17, 23, 0.88)', backdropFilter: 'blur(28px)' }}
        >
          <button
            onClick={() => setPagina('Home')}
            className="flex cursor-pointer items-center gap-2"
            aria-label="Ir para a página inicial"
          >
            <LogoAnel cor="#5a96f5" />
            <span className="display text-[19px] font-bold leading-none tracking-[-0.02em] text-white">
              focus
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {PAGINAS.map((p) => {
              const ativa = p === pagina
              return (
                <button
                  key={p}
                  onClick={() => setPagina(p)}
                  className={`relative h-10 cursor-pointer whitespace-nowrap rounded-full px-4 text-[14px] transition-colors duration-150 ${
                    ativa
                      ? 'font-semibold text-white'
                      : 'font-medium text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {ROTULOS[p]}
                  {ativa && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-blue-500"
                    />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="hidden h-6 w-px bg-white/15 md:block" />
            <button
              onClick={() => setPagina('Login')}
              className="hidden h-10 cursor-pointer items-center justify-center rounded-full px-4 text-[14px] font-medium text-white/80 transition-colors duration-150 hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              Entrar
            </button>
            <button
              onClick={() => setPagina('Get started')}
              className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#2e5bff] px-5 text-[14px] font-semibold text-white shadow-md shadow-blue-500/25 transition-all duration-150 hover:bg-blue-600 hover:scale-[1.02] active:scale-[0.985]"
            >
              Criar conta
            </button>
          </div>
        </header>
      </div>

      <main className="px-3 pt-[104px] md:px-4">{children}</main>

      {/* footer */}
      <footer className="mx-3 mb-3 mt-14 overflow-hidden rounded-[28px] bg-gray-950 px-8 pt-16 text-white md:mx-4 md:mb-4 md:px-14">
        <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-14">
          <div className="max-w-[34ch]">
            <div className="flex items-center gap-2.5">
              <LogoAnel cor="#5a96f5" />
              <span className="display text-2xl font-bold leading-none tracking-[-0.02em]">focus</span>
            </div>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-white/70">
              Um cronômetro que virou placar. 25 minutos por vez, em qualquer área que você resolveu levar a sério.
            </p>
          </div>
          <div className="flex flex-wrap gap-12 md:gap-16">
            <div>
              <div className="eyebrow mb-4 text-white/50 tracking-wider">PRODUTO</div>
              <ul className="grid list-none gap-3 p-0">
                {['Timer', 'Fila de tarefas', 'Painel', 'Integrações'].map((l) => (
                  <li key={l}>
                    <button
                      onClick={onComecar}
                      className="cursor-pointer text-[14.5px] text-white/70 transition-colors hover:text-white"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-4 text-white/50 tracking-wider">MÉTODO</div>
              <ul className="grid list-none gap-3 p-0">
                {[
                  { rotulo: 'Como funciona', destino: 'Method' as Pagina },
                  { rotulo: 'Modo Silencioso', destino: 'Method' as Pagina },
                  { rotulo: 'XP e níveis', destino: 'Method' as Pagina },
                  { rotulo: 'Planos', destino: 'Pricing' as Pagina },
                ].map((l) => (
                  <li key={l.rotulo}>
                    <button
                      onClick={() => setPagina(l.destino)}
                      className="cursor-pointer text-[14.5px] text-white/70 transition-colors hover:text-white"
                    >
                      {l.rotulo}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-4 text-white/50 tracking-wider">CONTATO</div>
              <ul className="grid list-none gap-3 p-0">
                <li>
                  <a
                    href="mailto:oi@focus.app"
                    className="text-[14.5px] text-white/70 transition-colors hover:text-white"
                  >
                    oi@focus.app
                  </a>
                </li>
                {['Central de ajuda', 'Privacidade'].map((l) => (
                  <li key={l}>
                    <span className="text-[14.5px] text-white/70">
                      {l}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-[1180px] border-t border-white/[0.12] pt-6 text-[13px] text-white/50">
          © 2026 Focus · Feito com muito café e pouca paciência
        </div>
        {/* a palavra gigante cortada pela borda inferior */}
        <div aria-hidden="true" className="relative mx-auto mt-8 max-w-[1180px]">
          <div
            className="display select-none font-extrabold leading-[0.76] text-white/[0.06]"
            style={{ fontSize: '21vw', letterSpacing: '-0.05em', marginBottom: '-0.24em' }}
          >
            focus
          </div>
        </div>
      </footer>
    </div>
  )
}
