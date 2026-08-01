import { useState } from 'react'
import type { Pagina } from './SiteShell'
import { Section } from './Section'
import { Azul } from './decor'
import { AnelEstatico } from './pecas'

const ABAS = [
  { rotulo: 'Foco', tempo: '25:00', legenda: 'Foco' },
  { rotulo: 'Pausa curta', tempo: '10:00', legenda: 'Pausa curta' },
  { rotulo: 'Pausa longa', tempo: '15:00', legenda: 'Pausa longa' },
]

const REGRAS = [
  {
    titulo: 'Uma tarefa por rodada',
    corpo: 'Se não cabe em 25 minutos, divida em duas tarefas.',
  },
  {
    titulo: 'Interrupção anula a rodada',
    corpo: 'Anote a distração, termine a rodada, resolva na pausa.',
  },
  {
    titulo: 'Estime antes de começar',
    corpo: 'Errar a estimativa é normal — errar ensina o seu ritmo real.',
  },
  {
    titulo: 'Conte o que terminou',
    corpo: 'O número no fim do dia é o único placar que importa.',
  },
]

export function Method({ setPagina: _setPagina }: { setPagina: (p: Pagina) => void }) {
  const [aba, setAba] = useState(0)
  const ativa = ABAS[aba]
  return (
    <>
      <Section apertada className="pt-20">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="eyebrow text-gray-500">O método</div>
          <h1 className="headline mt-5 text-[38px] text-gray-950 md:text-[52px]">
            O cronômetro de
            <br />
            cozinha do Cirillo,
            <br />
            <Azul>menos o tomate</Azul>
          </h1>
          <p className="mx-auto mt-6 max-w-[46ch] text-pretty text-[16px] leading-[1.6] text-gray-600">
            Criado no fim dos anos 1980 e ainda a forma mais confiável de tornar
            o estudo contável. Focus entrega isso como padrão e não discute com
            ele.
          </p>
        </div>
      </Section>

      <Section apertada>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="rounded-[24px] border border-gray-200 bg-white p-8 shadow-m">
            <div className="inline-flex rounded-full bg-cream-100 p-1">
              {ABAS.map((a, i) => (
                <button
                  key={a.rotulo}
                  onClick={() => setAba(i)}
                  className={`h-9 cursor-pointer whitespace-nowrap rounded-full px-4 text-[13.5px] font-semibold transition-colors duration-150 ${
                    i === aba ? 'bg-white text-gray-950 shadow-xs' : 'text-gray-500 hover:text-gray-950'
                  }`}
                >
                  {a.rotulo}
                </button>
              ))}
            </div>
            <div className="mt-8 flex justify-center pb-4">
              <AnelEstatico rotulo={ativa.legenda} tempo={ativa.tempo} size={260} />
            </div>
          </div>
          <div>
            <h2 className="headline text-[30px] text-gray-950 md:text-[34px]">25 minutos de trabalho</h2>
            <p className="mt-4 max-w-[46ch] text-pretty text-[15.5px] leading-[1.6] text-gray-600">
              Longo o bastante para chegar a algum lugar, curto o bastante para
              começar não ser uma decisão. Celular virado, uma tarefa, nenhuma
              aba.
            </p>
            <div className="mt-9 flex gap-14">
              <div>
                <div className="headline text-[36px] text-gray-950">25:00</div>
                <div className="mt-1 max-w-[16ch] text-[13.5px] text-gray-500">Uma rodada de foco</div>
              </div>
              <div>
                <div className="headline text-[36px] text-gray-950">4×</div>
                <div className="mt-1 max-w-[16ch] text-[13.5px] text-gray-500">Rodadas antes da pausa longa</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tom="cream">
        <div className="mx-auto max-w-[560px] text-center">
          <h2 className="headline text-[34px] text-gray-950 md:text-[40px]">As quatro regras</h2>
          <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-gray-600">
            São chatas de propósito. É por isso que aguentam a semana de provas.
          </p>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-4">
          {REGRAS.map((r, i) => (
            <div key={r.titulo} className="flex items-start gap-4">
              <span className="display grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gray-300 bg-white text-[13px] font-semibold text-gray-700">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="display m-0 text-[16.5px] font-bold leading-[1.3] tracking-[-0.01em] text-gray-950">
                  {r.titulo}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-gray-600">{r.corpo}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section apertada>
        <div
          className="mx-auto max-w-[1000px] rounded-[24px] px-8 py-16 text-center md:py-20"
          style={{ background: 'linear-gradient(180deg, #e6f2fb 0%, #fbfcfe 100%)' }}
        >
          <h2 className="headline text-[34px] text-gray-950 md:text-[42px]">Faça uma rodada agora</h2>
          <p className="mx-auto mt-4 max-w-[40ch] text-pretty text-[15.5px] leading-[1.6] text-gray-600">
            Sem conta, sem configuração. Vinte e cinco minutos a partir deste
            clique.
          </p>
          <button
            onClick={() => {
              window.location.hash = '#app'
            }}
            className="mt-8 inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-gray-950 px-8 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-gray-800 active:scale-[0.985]"
          >
            Começar o cronômetro
          </button>
        </div>
      </Section>
    </>
  )
}
