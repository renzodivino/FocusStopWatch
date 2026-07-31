import type { ReactNode } from 'react'
import { Botao } from '../components/Button'

export type Pagina = 'Home' | 'Method' | 'Pricing' | 'Get started'

export const PAGINAS: Pagina[] = ['Home', 'Method', 'Pricing', 'Get started']

interface SiteShellProps {
  pagina: Pagina
  setPagina: (p: Pagina) => void
  onComecar: () => void
  children: ReactNode
}

export function SiteShell({ pagina, setPagina, onComecar, children }: SiteShellProps) {
  return (
    <div className="site-mono min-h-screen bg-gray-25 p-4">
      {/* pill de navegação — vidro escuro flutuante */}
      <div className="sticky top-4 z-40">
        <div className="rounded-full border border-white/[0.14] bg-[var(--surface-glass-dark)] backdrop-blur-lg">
          <header className="flex items-center justify-between gap-6 py-3 pl-5 pr-3">
            <span className="display text-[17px] font-semibold leading-none tracking-[0.01em] text-white">
              focus
            </span>
            <nav className="hidden items-center gap-0.5 rounded-full border border-[var(--border-glass)] bg-[var(--surface-glass)] p-1 backdrop-blur-lg md:flex">
              {PAGINAS.map((p) => {
                const ativa = p === pagina
                return (
                  <button
                    key={p}
                    onClick={() => setPagina(p)}
                    className={`h-[34px] cursor-pointer whitespace-nowrap rounded-full px-4 text-[13.5px] font-medium transition-colors duration-150 ${
                      ativa ? 'bg-white text-gray-950' : 'text-white hover:bg-white/10'
                    }`}
                  >
                    {p}
                  </button>
                )
              })}
            </nav>
            <div className="flex items-center gap-2">
              <Botao variante="glass" tamanho="sm" seta onClick={() => setPagina('Get started')}>
                Start studying
              </Botao>
            </div>
          </header>
        </div>
      </div>

      <main className="-mt-[72px]">{children}</main>

      {/* footer */}
      <footer className="mt-16 rounded-[32px] bg-gray-900 px-12 pb-8 pt-16 text-white">
        <div className="flex flex-wrap justify-between gap-16">
          <div className="max-w-[34ch]">
            <div className="display text-2xl font-semibold leading-none">focus</div>
            <p className="mt-4 text-[15px] leading-[1.55] text-white/70">
              A Pomodoro clock built for students — 25 minutes at a time, all
              term long.
            </p>
          </div>
          <div className="flex flex-wrap gap-16">
            <div>
              <div className="eyebrow mb-4 text-white/50">Product</div>
              <ul className="grid list-none gap-3 p-0">
                {['Timer', 'Study queue', 'Statistics', 'Settings'].map((l) => (
                  <li key={l}>
                    <button
                      onClick={onComecar}
                      className="cursor-pointer text-[15px] text-white/70 transition-colors hover:text-white"
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-4 text-white/50">Method</div>
              <ul className="grid list-none gap-3 p-0">
                {['What is Pomodoro', 'For exam season', 'For thesis writing', 'Research'].map(
                  (l) => (
                    <li key={l}>
                      <a href="#" className="text-[15px] text-white/70 transition-colors hover:text-white">
                        {l}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-4 text-white/50">Campus</div>
              <ul className="grid list-none gap-3 p-0">
                {['Free for students', 'For study groups', 'hello@focus.study'].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[15px] text-white/70 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/[0.14] pt-6 text-xs text-white/50">
          © 2026 Focus. Built for people who have to read 400 pages by Friday.
        </div>
      </footer>
    </div>
  )
}
