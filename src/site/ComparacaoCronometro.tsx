import { useState } from 'react'
import { Reveal } from './motion'

const COM_FOCUS_ITENS = [
  'Seis rodadas medidas, cada uma com um nome',
  'Uma tarde inteira de código que aparece no placar',
  'O treino de terça entrou no mesmo streak',
  'No domingo, o quadro mostra onde a semana foi',
]

const SEM_FOCUS_ITENS = [
  '"Vou estudar a tarde toda" — e a tarde vira duas horas picadas',
  'Abre o material, abre o celular, perde o fio',
  'No fim do dia você não sabe se rendeu',
  'Culpa no domingo à noite',
]

export function ComparacaoCronometro() {
  const [comFocus, setComFocus] = useState(true)

  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[920px]">
        {/* Cabeçalho */}
        <Reveal className="text-center">
          <h2 className="text-[30px] sm:text-[38px] md:text-[46px] font-extrabold tracking-tight text-gray-950 leading-tight">
            O mesmo dia, com e sem{' '}
            <span className="inline-block rounded-md bg-[#f5ba42] px-2.5 py-0.5 text-gray-950">
              um cronômetro
            </span>
          </h2>

          {/* Toggle Sem Focus / Com Focus */}
          <div className="mt-8 inline-flex items-center rounded-full bg-gray-200/80 p-1">
            <button
              type="button"
              onClick={() => setComFocus(false)}
              className={`cursor-pointer rounded-full px-5 py-2 text-[14px] font-bold transition-all duration-150 ${
                !comFocus
                  ? 'bg-white text-gray-950 shadow-xs'
                  : 'text-gray-600 hover:text-gray-950'
              }`}
            >
              Sem Focus
            </button>
            <button
              type="button"
              onClick={() => setComFocus(true)}
              className={`cursor-pointer rounded-full px-5 py-2 text-[14px] font-bold transition-all duration-150 ${
                comFocus
                  ? 'bg-white text-gray-950 shadow-xs'
                  : 'text-gray-600 hover:text-gray-950'
              }`}
            >
              Com Focus
            </button>
          </div>
        </Reveal>

        {/* Quadro Escuro com a Lista */}
        <Reveal className="mt-10">
          <div className="rounded-[28px] bg-[#101116] p-7 sm:p-10 md:p-12 text-white shadow-xl transition-all duration-200">
            <div className="flex flex-col gap-5 sm:gap-6">
              {comFocus
                ? COM_FOCUS_ITENS.map((item) => (
                    <div key={item} className="flex items-center gap-4">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1b2b22] text-[#4ade80] text-xs font-bold">
                        ✓
                      </span>
                      <span className="text-[15px] sm:text-[16px] md:text-[17px] font-medium text-gray-200 leading-snug">
                        {item}
                      </span>
                    </div>
                  ))
                : SEM_FOCUS_ITENS.map((item) => (
                    <div key={item} className="flex items-center gap-4">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-gray-400 text-xs font-bold">
                        —
                      </span>
                      <span className="text-[15px] sm:text-[16px] md:text-[17px] font-medium text-gray-400 leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default ComparacaoCronometro
