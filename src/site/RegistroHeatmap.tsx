import { useState } from 'react'
import { Reveal } from './motion'

interface HeatCell {
  area?: 'Estudo' | 'Dev' | 'Físico' | 'Xadrez'
  color: string
  rodadas?: number
  tempo?: string
  dia: string
}

const DIAS_SEMANA = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

// Matriz 12 colunas x 7 linhas fiel ao design visual em Focus Site.pdf (slice_08)
const HEATMAP_MATRIX: (HeatCell | null)[][] = [
  // Linha 0 (Segunda)
  [
    { area: 'Estudo', color: '#818cf8', rodadas: 3, tempo: '1h15', dia: 'Segunda' },
    { area: 'Dev', color: '#34d399', rodadas: 4, tempo: '3h20', dia: 'Segunda' },
    { area: 'Estudo', color: '#2563eb', rodadas: 6, tempo: '2h30', dia: 'Segunda' },
    { area: 'Dev', color: '#34d399', rodadas: 3, tempo: '2h30', dia: 'Segunda' },
    { area: 'Estudo', color: '#818cf8', rodadas: 2, tempo: '50m', dia: 'Segunda' },
    { area: 'Dev', color: '#34d399', rodadas: 4, tempo: '3h20', dia: 'Segunda' },
    { area: 'Estudo', color: '#2563eb', rodadas: 5, tempo: '2h05', dia: 'Segunda' },
    { area: 'Dev', color: '#34d399', rodadas: 3, tempo: '2h30', dia: 'Segunda' },
    { area: 'Estudo', color: '#818cf8', rodadas: 3, tempo: '1h15', dia: 'Segunda' },
    { area: 'Dev', color: '#34d399', rodadas: 4, tempo: '3h20', dia: 'Segunda' },
    { area: 'Estudo', color: '#2563eb', rodadas: 6, tempo: '2h30', dia: 'Segunda' },
    { area: 'Dev', color: '#34d399', rodadas: 5, tempo: '4h10', dia: 'Segunda' },
  ],
  // Linha 1 (Terça)
  [
    { area: 'Dev', color: '#34d399', rodadas: 3, tempo: '2h30', dia: 'Terça' },
    { area: 'Físico', color: '#fb923c', rodadas: 2, tempo: '1h00', dia: 'Terça' },
    { area: 'Dev', color: '#34d399', rodadas: 4, tempo: '3h20', dia: 'Terça' },
    { area: 'Físico', color: '#ea580c', rodadas: 3, tempo: '1h30', dia: 'Terça' },
    { area: 'Dev', color: '#34d399', rodadas: 3, tempo: '2h30', dia: 'Terça' },
    { area: 'Físico', color: '#fb923c', rodadas: 2, tempo: '1h00', dia: 'Terça' },
    { area: 'Dev', color: '#34d399', rodadas: 4, tempo: '3h20', dia: 'Terça' },
    { area: 'Físico', color: '#ea580c', rodadas: 3, tempo: '1h30', dia: 'Terça' },
    { area: 'Dev', color: '#34d399', rodadas: 3, tempo: '2h30', dia: 'Terça' },
    { area: 'Físico', color: '#fb923c', rodadas: 2, tempo: '1h00', dia: 'Terça' },
    { area: 'Dev', color: '#34d399', rodadas: 4, tempo: '3h20', dia: 'Terça' },
    { area: 'Físico', color: '#ea580c', rodadas: 4, tempo: '2h00', dia: 'Terça' },
  ],
  // Linha 2 (Quarta)
  [
    null,
    null,
    { area: 'Estudo', color: '#818cf8', rodadas: 2, tempo: '50m', dia: 'Quarta' },
    { area: 'Estudo', color: '#3b82f6', rodadas: 4, tempo: '1h40', dia: 'Quarta' },
    { area: 'Estudo', color: '#1d4ed8', rodadas: 6, tempo: '2h30', dia: 'Quarta' },
    null,
    null,
    null,
    null,
    null,
    { area: 'Estudo', color: '#60a5fa', rodadas: 3, tempo: '1h15', dia: 'Quarta' },
    { area: 'Estudo', color: '#2563eb', rodadas: 5, tempo: '2h05', dia: 'Quarta' },
  ],
  // Linha 3 (Quinta)
  [
    null,
    { area: 'Dev', color: '#059669', rodadas: 6, tempo: '5h00', dia: 'Quinta' },
    null,
    null,
    null,
    null,
    { area: 'Físico', color: '#f97316', rodadas: 3, tempo: '1h30', dia: 'Quinta' },
    null,
    { area: 'Físico', color: '#ea580c', rodadas: 3, tempo: '1h30', dia: 'Quinta' },
    { area: 'Dev', color: '#059669', rodadas: 5, tempo: '4h10', dia: 'Quinta' },
    { area: 'Físico', color: '#fb923c', rodadas: 2, tempo: '1h00', dia: 'Quinta' },
    { area: 'Dev', color: '#34d399', rodadas: 4, tempo: '3h20', dia: 'Quinta' },
  ],
  // Linha 4 (Sexta)
  [
    { area: 'Dev', color: '#34d399', rodadas: 3, tempo: '2h30', dia: 'Sexta' },
    { area: 'Xadrez', color: '#a78bfa', rodadas: 4, tempo: '1h20', dia: 'Sexta' },
    null,
    { area: 'Xadrez', color: '#a78bfa', rodadas: 3, tempo: '1h00', dia: 'Sexta' },
    { area: 'Dev', color: '#34d399', rodadas: 4, tempo: '3h20', dia: 'Sexta' },
    { area: 'Xadrez', color: '#8b5cf6', rodadas: 5, tempo: '1h40', dia: 'Sexta' },
    { area: 'Dev', color: '#059669', rodadas: 6, tempo: '5h00', dia: 'Sexta' },
    { area: 'Xadrez', color: '#a78bfa', rodadas: 4, tempo: '1h20', dia: 'Sexta' },
    { area: 'Dev', color: '#34d399', rodadas: 3, tempo: '2h30', dia: 'Sexta' },
    { area: 'Xadrez', color: '#8b5cf6', rodadas: 5, tempo: '1h40', dia: 'Sexta' },
    { area: 'Dev', color: '#059669', rodadas: 5, tempo: '4h10', dia: 'Sexta' },
    { area: 'Xadrez', color: '#a78bfa', rodadas: 4, tempo: '1h20', dia: 'Sexta' },
  ],
  // Linha 5 (Sábado)
  [
    { area: 'Estudo', color: '#60a5fa', rodadas: 3, tempo: '1h15', dia: 'Sábado' },
    { area: 'Estudo', color: '#818cf8', rodadas: 2, tempo: '50m', dia: 'Sábado' },
    { area: 'Estudo', color: '#2563eb', rodadas: 5, tempo: '2h05', dia: 'Sábado' },
    { area: 'Estudo', color: '#1d4ed8', rodadas: 7, tempo: '2h55', dia: 'Sábado' },
    { area: 'Estudo', color: '#60a5fa', rodadas: 3, tempo: '1h15', dia: 'Sábado' },
    { area: 'Estudo', color: '#60a5fa', rodadas: 4, tempo: '1h40', dia: 'Sábado' },
    { area: 'Estudo', color: '#3b82f6', rodadas: 4, tempo: '1h40', dia: 'Sábado' },
    { area: 'Estudo', color: '#1d4ed8', rodadas: 6, tempo: '2h30', dia: 'Sábado' },
    null,
    { area: 'Estudo', color: '#60a5fa', rodadas: 3, tempo: '1h15', dia: 'Sábado' },
    { area: 'Estudo', color: '#3b82f6', rodadas: 4, tempo: '1h40', dia: 'Sábado' },
    { area: 'Estudo', color: '#1d4ed8', rodadas: 6, tempo: '2h30', dia: 'Sábado' },
  ],
  // Linha 6 (Domingo)
  [
    { area: 'Xadrez', color: '#8b5cf6', rodadas: 4, tempo: '1h20', dia: 'Domingo' },
    { area: 'Físico', color: '#fb923c', rodadas: 2, tempo: '1h00', dia: 'Domingo' },
    { area: 'Xadrez', color: '#c4b5fd', rodadas: 2, tempo: '40m', dia: 'Domingo' },
    { area: 'Físico', color: '#ea580c', rodadas: 3, tempo: '1h30', dia: 'Domingo' },
    { area: 'Xadrez', color: '#8b5cf6', rodadas: 5, tempo: '1h40', dia: 'Domingo' },
    { area: 'Físico', color: '#fb923c', rodadas: 2, tempo: '1h00', dia: 'Domingo' },
    { area: 'Xadrez', color: '#c4b5fd', rodadas: 2, tempo: '40m', dia: 'Domingo' },
    { area: 'Físico', color: '#ea580c', rodadas: 4, tempo: '2h00', dia: 'Domingo' },
    { area: 'Xadrez', color: '#8b5cf6', rodadas: 4, tempo: '1h20', dia: 'Domingo' },
    { area: 'Físico', color: '#fb923c', rodadas: 3, tempo: '1h30', dia: 'Domingo' },
    { area: 'Xadrez', color: '#c4b5fd', rodadas: 3, tempo: '1h00', dia: 'Domingo' },
    { area: 'Físico', color: '#ea580c', rodadas: 4, tempo: '2h00', dia: 'Domingo' },
  ],
]

export function RegistroHeatmap() {
  const [hoveredCell, setHoveredCell] = useState<{
    semana: number
    linha: number
    data: HeatCell | null
  } | null>(null)

  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.18fr]">
          {/* Coluna Esquerda: Textos, Métricas e Legenda */}
          <Reveal>
            <div>
              <h2
                className="headline text-gray-950"
                style={{ fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.08 }}
              >
                O registro que não
                <br />
                dá para discutir
              </h2>

              <p className="mt-5 max-w-[46ch] text-pretty text-[15.5px] leading-[1.6] text-gray-600">
                Cada rodada conta um quadradinho — e agora a cor diz de qual área ela veio.
                Doze semanas de qualquer coisa que você resolveu medir.
              </p>

              {/* Métricas lado a lado */}
              <div className="mt-8 flex flex-wrap items-baseline gap-10 md:gap-14">
                <div>
                  <div className="headline text-[42px] font-bold text-gray-950 md:text-[48px]">
                    214
                  </div>
                  <div className="mt-1 text-[13.5px] text-gray-500">
                    rodadas no trimestre
                  </div>
                </div>
                <div>
                  <div className="headline text-[42px] font-bold text-gray-950 md:text-[48px]">
                    18
                  </div>
                  <div className="mt-1 text-[13.5px] text-gray-500">
                    dias seguidos, somando áreas
                  </div>
                </div>
              </div>

              {/* Legenda com marcadores circulares coloridos */}
              <div className="mt-8 flex flex-wrap items-center gap-5 text-[13.5px] font-medium text-gray-700">
                <div className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3b82f6]" aria-hidden="true" />
                  <span>Estudo</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" aria-hidden="true" />
                  <span>Dev</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f97316]" aria-hidden="true" />
                  <span>Físico</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8b5cf6]" aria-hidden="true" />
                  <span>Xadrez</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Coluna Direita: Cartão do Heatmap Multicolorido */}
          <Reveal atraso={0.12}>
            <div className="relative rounded-[28px] border border-gray-200/80 bg-white p-6 shadow-sm md:p-8">
              {/* Tooltip interativo discreto ao passar o cursor sobre as células */}
              <div className="mb-4 flex h-6 items-center justify-between text-xs">
                {hoveredCell?.data ? (
                  <div className="flex items-center gap-2 font-medium text-gray-700">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: hoveredCell.data.color }}
                    />
                    <span>
                      {hoveredCell.data.dia} (Semana {hoveredCell.semana + 1}) ·{' '}
                      <strong className="text-gray-950">{hoveredCell.data.area}</strong> —{' '}
                      {hoveredCell.data.rodadas} {hoveredCell.data.rodadas === 1 ? 'bloco' : 'blocos'} ({hoveredCell.data.tempo})
                    </span>
                  </div>
                ) : hoveredCell && !hoveredCell.data ? (
                  <span className="text-gray-400">
                    {DIAS_SEMANA[hoveredCell.linha]} (Semana {hoveredCell.semana + 1}) · Sem registro
                  </span>
                ) : (
                  <span className="text-gray-400">
                    Passe o mouse sobre os blocos para ver o resumo
                  </span>
                )}
              </div>

              {/* Grade de 12 colunas x 7 linhas */}
              <div className="overflow-x-auto pb-1">
                <div
                  className="grid min-w-[340px] gap-2 md:gap-2.5"
                  style={{ gridTemplateColumns: 'repeat(12, minmax(0, 1fr))' }}
                >
                  {Array.from({ length: 12 }, (_, colIdx) => (
                    <div key={colIdx} className="grid gap-2 md:gap-2.5">
                      {Array.from({ length: 7 }, (_, rowIdx) => {
                        const cell = HEATMAP_MATRIX[rowIdx][colIdx]
                        const isHovered =
                          hoveredCell?.semana === colIdx && hoveredCell?.linha === rowIdx

                        return (
                          <div
                            key={rowIdx}
                            onMouseEnter={() =>
                              setHoveredCell({ semana: colIdx, linha: rowIdx, data: cell })
                            }
                            onMouseLeave={() => setHoveredCell(null)}
                            className="aspect-square w-full rounded-[6px] transition-all duration-150 md:rounded-[8px]"
                            style={{
                              backgroundColor: cell ? cell.color : '#eff1f5',
                              transform: isHovered ? 'scale(1.18)' : 'scale(1)',
                              boxShadow: isHovered ? '0 4px 10px rgba(0,0,0,0.12)' : 'none',
                              zIndex: isHovered ? 10 : 1,
                              cursor: cell ? 'pointer' : 'default',
                            }}
                            title={
                              cell
                                ? `${cell.dia} (Semana ${colIdx + 1}): ${cell.area} · ${cell.rodadas} rodadas (${cell.tempo})`
                                : `${DIAS_SEMANA[rowIdx]} (Semana ${colIdx + 1}): sem registro`
                            }
                          />
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Rodapé da Grade */}
              <div className="mt-5 flex items-center justify-between text-[13px] font-medium text-gray-500">
                <span>12 semanas atrás</span>
                <span>esta semana</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
