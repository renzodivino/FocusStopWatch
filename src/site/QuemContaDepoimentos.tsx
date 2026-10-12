import { Reveal } from './motion'

interface DepoimentoItem {
  id: string
  citacao: string
  autor: string
  subtitulo: string
  cardBg: string
  textColor: string
  authorColor: string
  metaColor: string
  border?: string
  shadow?: string
}

const DEPOIMENTOS: DepoimentoItem[] = [
  {
    id: 'marina',
    citacao:
      'Passei a ver a semana em blocos, não em sensação. Seis blocos de código num dia é um dia bom, e eu não precisava mais adivinhar isso.',
    autor: 'Marina Duarte',
    subtitulo: 'Dev backend · 19 dias de streak',
    cardBg: 'bg-white',
    border: 'border border-gray-200/80',
    shadow: 'shadow-xs',
    textColor: 'text-gray-900',
    authorColor: 'text-gray-950',
    metaColor: 'text-gray-500',
  },
  {
    id: 'thiago',
    citacao:
      'O treino já existia. O que não existia era ele contar junto com o resto — agora terça-feira chuvosa custa caro no heatmap.',
    autor: 'Thiago Amaral',
    subtitulo: 'Corredor amador · 12 semanas',
    cardBg: 'bg-[#fef4e6]',
    border: 'border border-[#f5e4cd]/60',
    textColor: 'text-gray-900',
    authorColor: 'text-gray-950',
    metaColor: 'text-[#8c7457]',
  },
  {
    id: 'julia',
    citacao:
      'A matéria acumula do mesmo jeito, mas eu paro de mentir pra mim sobre quanto tempo estudei. É meio brutal, funciona.',
    autor: 'Júlia Rocha',
    subtitulo: 'Graduação · 31 dias de streak',
    cardBg: 'bg-[#d7ece1]',
    border: 'border border-[#c3ded0]/60',
    textColor: 'text-gray-900',
    authorColor: 'text-gray-950',
    metaColor: 'text-[#4a6b5a]',
  },
  {
    id: 'caio',
    citacao:
      'Quarenta blitz por dia não é treino, é ansiedade. Agora são duas partidas medidas e vinte minutos de análise que aparecem no painel.',
    autor: 'Caio Bernardes',
    subtitulo: 'Xadrez · +34 elo no mês',
    cardBg: 'bg-[#131417]',
    shadow: 'shadow-md',
    textColor: 'text-white/95',
    authorColor: 'text-white',
    metaColor: 'text-white/60',
  },
]

export function QuemContaDepoimentos() {
  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        {/* Título Central */}
        <Reveal className="mx-auto max-w-[680px] text-center">
          <h2
            className="headline text-gray-950"
            style={{ fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.15 }}
          >
            Quem já conta em rodadas
          </h2>
        </Reveal>

        {/* Grade 2x2 com os 4 perfis */}
        <div className="mx-auto mt-12 grid max-w-[1080px] gap-5 md:grid-cols-2">
          {DEPOIMENTOS.map((d, i) => (
            <Reveal key={d.id} atraso={i * 0.08}>
              <figure
                className={`m-0 flex h-full flex-col justify-between rounded-[24px] p-7 md:p-9 ${d.cardBg} ${
                  d.border ?? ''
                } ${d.shadow ?? ''}`}
              >
                <blockquote
                  className={`m-0 text-pretty text-[16.5px] font-medium leading-[1.5] tracking-[-0.01em] md:text-[17.5px] ${d.textColor}`}
                >
                  {d.citacao}
                </blockquote>
                <figcaption className="mt-8 pt-2">
                  <div className={`text-[15px] font-bold ${d.authorColor}`}>{d.autor}</div>
                  <div className={`mt-0.5 text-[13.5px] ${d.metaColor}`}>{d.subtitulo}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
