import { Reveal } from './motion'

interface BentoCardProps {
  tag: string
  titulo: string
  corpo: string
  bgClass: string
  tagClass: string
  textClass?: string
  bodyClass?: string
}

const CARDS: BentoCardProps[] = [
  {
    tag: 'FOCO',
    titulo: 'Um anel, um número',
    corpo: 'O mostrador esvazia e não te diz mais nada. Sem barulho, sem confete, sem badge no meio da sessão.',
    bgClass: 'bg-[#f5ba42]',
    tagClass: 'bg-black/10 text-gray-950',
    textClass: 'text-gray-950',
    bodyClass: 'text-gray-950/80',
  },
  {
    tag: 'FILA',
    titulo: 'Uma tarefa por rodada',
    corpo: 'Categoria livre: estudo, código, treino, xadrez. A estimativa continua em blocos.',
    bgClass: 'bg-white border border-gray-200/90 shadow-xs',
    tagClass: 'bg-gray-100 text-gray-700',
    textClass: 'text-gray-950',
    bodyClass: 'text-gray-600',
  },
  {
    tag: 'REGISTRO',
    titulo: 'Doze semanas coloridas',
    corpo: 'O heatmap ganhou cor por área — dá pra ver num relance se a semana foi só código.',
    bgClass: 'bg-[#f5ba42]',
    tagClass: 'bg-black/10 text-gray-950',
    textClass: 'text-gray-950',
    bodyClass: 'text-gray-950/80',
  },
  {
    tag: 'SILÊNCIO',
    titulo: 'A sala escurece',
    corpo: 'O Modo Silencioso apaga a interface inteira. Nenhum elemento de gamificação entra aqui.',
    bgClass: 'bg-[#d6eae1]',
    tagClass: 'bg-[#badcd0] text-[#134e4a]',
    textClass: 'text-gray-950',
    bodyClass: 'text-[#134e4a]/85',
  },
  {
    tag: 'PRESETS',
    titulo: 'Rodadas com nome',
    corpo: 'Batize o bloco e o registro passa a contar uma história, não uma pilha de minutos.',
    bgClass: 'bg-white border border-gray-200/90 shadow-xs',
    tagClass: 'bg-gray-100 text-gray-700',
    textClass: 'text-gray-950',
    bodyClass: 'text-gray-600',
  },
  {
    tag: 'ÁREAS',
    titulo: 'Tempo por área',
    corpo: 'Estudo, dev, físico, xadrez: horas, XP e nível separados por onde você investiu.',
    bgClass: 'bg-[#fcf0dd]',
    tagClass: 'bg-[#fae2c0] text-[#7a4816]',
    textClass: 'text-gray-950',
    bodyClass: 'text-[#7a4816]/85',
  },
]

export function BentoSemana() {
  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1080px]">
        {/* Cabeçalho */}
        <Reveal className="mx-auto max-w-[680px] text-center">
          <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-extrabold tracking-tight text-gray-950 leading-[1.15]">
            Tudo que uma{' '}
            <span className="inline-block rounded-md bg-[#f5ba42] px-2.5 py-0.5 text-gray-950">
              semana
            </span>{' '}
            precisa
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-[15px] sm:text-[16px] md:text-[17px] leading-relaxed text-gray-600">
            O Focus não promete que você vai render mais. Promete que você vai saber o que andou fazendo.
          </p>
        </Reveal>

        {/* Grade Bento 2 colunas */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {CARDS.map((card, i) => (
            <Reveal key={card.tag} atraso={i * 0.05}>
              <div className={`flex flex-col justify-between rounded-[26px] p-7 md:p-9 min-h-[200px] h-full ${card.bgClass}`}>
                <div>
                  <span className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${card.tagClass}`}>
                    {card.tag}
                  </span>
                  <h3 className={`mt-4 text-[21px] sm:text-[23px] font-extrabold tracking-tight ${card.textClass}`}>
                    {card.titulo}
                  </h3>
                  <p className={`mt-2.5 text-[14.5px] sm:text-[15px] leading-relaxed ${card.bodyClass}`}>
                    {card.corpo}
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
export default BentoSemana
