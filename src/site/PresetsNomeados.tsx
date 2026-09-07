import { useState } from 'react'
import { Reveal } from './motion'

interface PresetItem {
  id: string
  nome: string
  area: string
  tagColor: string
  dotColor: string
  foco: string
  pausa: string
  blocos: string
  progresso: number // porcentagem 0-100
  nota: string
}

const PRESETS: PresetItem[] = [
  {
    id: 'primeira-rodada',
    nome: 'Primeira rodada',
    area: 'ESTUDO',
    tagColor: 'text-blue-600',
    dotColor: '#2e5bff',
    foco: '25 min',
    pausa: '5 min pausa',
    blocos: '4 blocos',
    progresso: 25,
    nota: 'notificação suave · 2h00 total',
  },
  {
    id: 'sprint-codigo',
    nome: 'Sprint de código',
    area: 'DEV',
    tagColor: 'text-gray-400',
    dotColor: '#2e5bff',
    foco: '50 min',
    pausa: '10 min pausa',
    blocos: '3 blocos',
    progresso: 65,
    nota: 'sem notificação · 3h00 total',
  },
  {
    id: 'vespera-prova',
    nome: 'Véspera de prova',
    area: 'ESTUDO',
    tagColor: 'text-blue-600',
    dotColor: '#2e5bff',
    foco: '45 min',
    pausa: '15 min pausa',
    blocos: '4 blocos',
    progresso: 50,
    nota: 'notificação suave · 4h00 total',
  },
  {
    id: 'treino-intervalado',
    nome: 'Treino intervalado',
    area: 'FÍSICO',
    tagColor: 'text-orange-500',
    dotColor: '#fc4c02',
    foco: '30 min',
    pausa: '5 min pausa',
    blocos: '3 blocos',
    progresso: 75,
    nota: 'sincroniza Strava · 1h45 total',
  },
  {
    id: 'blitz-analise',
    nome: 'Blitz e análise',
    area: 'XADREZ',
    tagColor: 'text-purple-600',
    dotColor: '#7c3aed',
    foco: '20 min',
    pausa: '5 min pausa',
    blocos: '5 blocos',
    progresso: 40,
    nota: 'sincroniza Chess.com · 2h05 total',
  },
]

export function PresetsNomeados() {
  const [ativoId, setAtivoId] = useState('sprint-codigo')
  const ativo = PRESETS.find((p) => p.id === ativoId) ?? PRESETS[1]

  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1020px]">
        {/* Cabeçalho */}
        <Reveal className="mx-auto max-w-[640px] text-center">
          <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-extrabold tracking-tight text-gray-950 leading-tight">
            Dê nome ao seu tempo
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-[15px] sm:text-[16px] md:text-[17px] leading-relaxed text-gray-600">
            Mesmo bloco, intenções diferentes. Nomear ajuda o registro a fazer sentido depois.
          </p>
        </Reveal>

        {/* Layout: Lista de presets à esquerda e card à direita */}
        <div className="mt-12 md:mt-16 grid items-center gap-10 md:grid-cols-[1fr_420px] lg:grid-cols-[1fr_460px]">
          {/* Lista de presets selecionáveis */}
          <Reveal>
            <div className="flex flex-col gap-4 sm:gap-5">
              {PRESETS.map((preset) => {
                const isSelected = preset.id === ativoId
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAtivoId(preset.id)}
                    className={`cursor-pointer text-left text-[20px] sm:text-[24px] md:text-[26px] font-bold tracking-tight transition-all duration-150 ${
                      isSelected
                        ? 'text-gray-950 translate-x-2'
                        : 'text-gray-400 hover:text-gray-700'
                    }`}
                  >
                    {preset.nome}
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Cartão de visualização do preset ativo */}
          <Reveal atraso={0.1}>
            <div className="rounded-[24px] border border-gray-200/90 bg-white p-7 sm:p-9 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-gray-400">
                  {ativo.area}
                </span>
                <span
                  className="h-4 w-4 rounded-full transition-colors duration-200"
                  style={{ backgroundColor: ativo.dotColor }}
                />
              </div>

              <h3 className="mt-3 text-[22px] sm:text-[24px] font-extrabold tracking-tight text-gray-950">
                {ativo.nome}
              </h3>

              {/* Chips de parâmetros */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gray-100 px-3.5 py-1.5 font-mono text-[12px] font-semibold text-gray-700">
                  {ativo.foco}
                </span>
                <span className="rounded-full bg-gray-100 px-3.5 py-1.5 font-mono text-[12px] font-semibold text-gray-700">
                  {ativo.pausa}
                </span>
                <span className="rounded-full bg-gray-100 px-3.5 py-1.5 font-mono text-[12px] font-semibold text-gray-700">
                  {ativo.blocos}
                </span>
              </div>

              {/* Barra de progresso */}
              <div className="mt-7 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-[#10b981] transition-all duration-300"
                  style={{ width: `${ativo.progresso}%` }}
                />
              </div>

              {/* Nota de rodapé */}
              <p className="mt-5 font-mono text-[12px] text-gray-400">
                {ativo.nota}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
export default PresetsNomeados
