import type { Pagina } from './SiteShell'
import { Section } from './Section'
import { Azul } from './decor'
import { Heatmap } from './pecas'

interface Plano {
  nome: string
  preco: string
  detalhe: string
  itens: string[]
  destaque?: boolean
}

const PLANOS: Plano[] = [
  {
    nome: 'Gratuito',
    preco: 'Grátis',
    detalhe: 'Para começar (com seu e-mail)',
    itens: ['Timer e fila completos', 'Quadro de 12 semanas', 'Três matérias', 'Web e celular'],
  },
  {
    nome: 'Semestre',
    preco: 'R$ 12 /mês',
    detalhe: 'Cobrado por semestre',
    itens: [
      'Matérias ilimitadas',
      'Estatísticas do semestre',
      'Modo silencioso e sons',
      'Exportar o registro em PDF',
    ],
    destaque: true,
  },
  {
    nome: 'Grupo de estudo',
    preco: 'R$ 39 /mês',
    detalhe: 'Até 8 pessoas',
    itens: ['Filas compartilhadas', 'Sequências e rodadas do grupo', 'Salas silenciosas de estudo', 'Uma única fatura'],
  },
]

function ColunaPlano({ plano, onEscolher }: { plano: Plano; onEscolher: () => void }) {
  return (
    <div
      className={`flex h-full flex-col p-8 ${
        plano.destaque
          ? 'rounded-[24px] border border-blue-200 bg-white shadow-[0_0_0_4px_var(--color-blue-50),var(--shadow-m)]'
          : ''
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="display m-0 text-[17px] font-bold tracking-[-0.01em] text-gray-950">{plano.nome}</h3>
        {plano.destaque && (
          <span className="inline-flex h-7 items-center rounded-full bg-gray-950 px-3 text-[11.5px] font-semibold text-white">
            Mais escolhido
          </span>
        )}
      </div>
      <div className="headline mt-4 text-[34px] text-gray-950">{plano.preco}</div>
      <div className="mt-1 text-[12.5px] text-gray-500">{plano.detalhe}</div>
      <ul className="mt-7 grid list-none gap-3.5 p-0">
        {plano.itens.map((i) => (
          <li key={i} className="flex gap-2.5 text-[14.5px] leading-[1.4] text-gray-700">
            <span className="text-blue-600">✓</span>
            {i}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-9">
        <button
          onClick={onEscolher}
          className={`inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full px-6 text-[14.5px] font-semibold transition-colors duration-150 active:scale-[0.985] ${
            plano.destaque
              ? 'bg-gray-950 text-white hover:bg-gray-800'
              : 'border border-gray-300 bg-white text-gray-950 hover:bg-gray-50'
          }`}
        >
          Escolher {plano.nome}
        </button>
      </div>
    </div>
  )
}

export function Pricing({ setPagina }: { setPagina: (p: Pagina) => void }) {
  return (
    <>
      <Section apertada className="pt-20">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="eyebrow text-gray-500">Planos</div>
          <h1 className="headline mt-5 text-[38px] text-gray-950 md:text-[52px]">
            Grátis enquanto
            <br />
            você estuda.
            <br />
            <Azul>Barato se você não estuda</Azul>
          </h1>
          <p className="mx-auto mt-6 max-w-[42ch] text-pretty text-[16px] leading-[1.6] text-gray-600">
            Sem contagem regressiva de teste, sem parede de recurso no meio da
            prova.
          </p>
        </div>
      </Section>

      <Section apertada>
        <div className="mx-auto grid max-w-[1060px] items-stretch gap-4 md:grid-cols-3">
          {PLANOS.map((p) => (
            <ColunaPlano key={p.nome} plano={p} onEscolher={() => setPagina('Get started')} />
          ))}
        </div>
      </Section>

      <Section tom="cream">
        <div className="mx-auto max-w-[980px]">
          <div className="rounded-[24px] border border-gray-200 bg-white p-8 shadow-m md:p-12">
            <blockquote className="display m-0 max-w-[30ch] text-pretty text-[26px] font-bold leading-[1.3] tracking-[-0.02em] text-gray-950 md:text-[32px]">
              "Parei de estudar por seis horas e comecei a estudar por oito
              rodadas. A segunda realmente acontece."
            </blockquote>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
              <div className="text-[14px] text-gray-500">Marina Duarte · 3° ano, Química</div>
              <div className="flex gap-12">
                <div>
                  <div className="headline text-[30px] text-gray-950">214</div>
                  <div className="mt-0.5 text-[12.5px] text-gray-500">Rodadas no semestre</div>
                </div>
                <div>
                  <div className="headline text-[30px] text-gray-950">11</div>
                  <div className="mt-0.5 text-[12.5px] text-gray-500">Dias seguidos</div>
                </div>
              </div>
            </div>
            <Heatmap className="mt-10" rotulo="O semestre da Marina, um quadrado por dia" />
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={() => setPagina('Get started')}
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-gray-950 px-8 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-gray-800 active:scale-[0.985]"
            >
              Começar minha primeira rodada
            </button>
          </div>
        </div>
      </Section>
    </>
  )
}
