import { Reveal } from './motion'

interface PersonaCardProps {
  tag: string
  titulo: string
  corpo: string
  bgClass: string
  tagClass: string
  boxBgClass: string
  labelClass: string
  metricClass: string
  metrica: string
}

const PERSONAS: PersonaCardProps[] = [
  {
    tag: 'ESTUDO',
    titulo: 'Você senta às 20h e às 23h ainda está na primeira página.',
    corpo: 'Fila de matérias com estimativa em blocos, e um registro que mostra onde as três horas foram.',
    bgClass: 'bg-[#f5ba42]',
    tagClass: 'bg-black/10 text-gray-950',
    boxBgClass: 'bg-[#f0ad2c]/35',
    labelClass: 'text-gray-900/70',
    metricClass: 'text-gray-950',
    metrica: '6 blocos · 2h30 na semana',
  },
  {
    tag: 'DEV',
    titulo: 'A task era de duas horas. Já são seis e o PR nem abriu.',
    corpo: 'Tempo de código entra no mesmo placar do resto — sem cronômetro paralelo, sem planilha.',
    bgClass: 'bg-white border border-gray-200/90 shadow-xs',
    tagClass: 'bg-gray-100 text-gray-700',
    boxBgClass: 'bg-gray-50 border border-gray-100',
    labelClass: 'text-gray-400',
    metricClass: 'text-gray-950',
    metrica: '2h40 hoje · 1 interrupção',
  },
  {
    tag: 'FÍSICO',
    titulo: 'Treinar é fácil. Treinar terça que vem é o problema.',
    corpo: 'A corrida chega pela Strava e alimenta o mesmo streak do estudo e do código.',
    bgClass: 'bg-[#d6eae1]',
    tagClass: 'bg-[#badcd0] text-[#134e4a]',
    boxBgClass: 'bg-[#bfe0d2]/50',
    labelClass: 'text-[#134e4a]/70',
    metricClass: 'text-[#134e4a]',
    metrica: '8,4 km · 5:01 /km',
  },
  {
    tag: 'XADREZ',
    titulo: 'Quarenta blitz por dia e nenhuma ideia se você melhorou.',
    corpo: 'Chess.com e Lichess entram como treino medido, não como pausa culpada.',
    bgClass: 'bg-[#fcf0dd]',
    tagClass: 'bg-[#fae2c0] text-[#7a4816]',
    boxBgClass: 'bg-[#f3d9b8]/50',
    labelClass: 'text-[#7a4816]/70',
    metricClass: 'text-[#7a4816]',
    metrica: '12 partidas · +34 elo',
  },
]

export function ParaQuemPersonas() {
  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1080px]">
        {/* Cabeçalho */}
        <Reveal className="mx-auto max-w-[680px] text-center">
          <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-extrabold tracking-tight text-gray-950 leading-[1.15]">
            Para quem{' '}
            <span className="inline-block rounded-md bg-[#f5ba42] px-2.5 py-0.5 text-gray-950">
              é
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-[15px] sm:text-[16px] md:text-[17px] leading-relaxed text-gray-600">
            Quatro rotinas diferentes, o mesmo problema: o tempo passou e ninguém anotou. O Focus anota.
          </p>
        </Reveal>

        {/* Grid 2x2 */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PERSONAS.map((item, i) => (
            <Reveal key={item.tag} atraso={i * 0.05}>
              <div className={`flex flex-col justify-between rounded-[28px] p-7 sm:p-9 min-h-[300px] h-full ${item.bgClass}`}>
                <div>
                  <span className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${item.tagClass}`}>
                    {item.tag}
                  </span>
                  <h3 className="mt-5 text-[21px] sm:text-[23px] font-extrabold tracking-tight text-gray-950 leading-snug">
                    {item.titulo}
                  </h3>
                  <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-relaxed text-gray-900/80">
                    {item.corpo}
                  </p>
                </div>

                {/* Box O Focus Conta */}
                <div className={`mt-8 rounded-[18px] p-4 ${item.boxBgClass}`}>
                  <p className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] ${item.labelClass}`}>
                    O FOCUS CONTA
                  </p>
                  <p className={`mt-1 font-mono text-[14px] sm:text-[15px] font-extrabold tracking-tight ${item.metricClass}`}>
                    {item.metrica}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
export default ParaQuemPersonas
