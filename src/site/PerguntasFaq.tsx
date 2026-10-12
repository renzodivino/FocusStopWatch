import { useState, useRef, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from './motion'

interface FaqItem {
  q: string
  a: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'E se eu for interrompido no meio da rodada?',
    a: 'A rodada dá pausa. O Focus registra a interrupção em vez de fingir que ela não aconteceu — e o número no fim do dia continua sendo verdade.',
  },
  {
    q: 'Vinte e cinco minutos é pouco para mim.',
    a: 'Então mude. O clássico é o padrão, não uma regra: existem presets de 45 e 50 minutos, e quem escreve TCC quase sempre usa esses. O que não muda é a estrutura — bloco de foco, pausa curta, pausa longa depois de quatro rodadas.',
  },
  {
    q: 'Preciso pagar para usar?',
    a: 'Não. O timer, a fila de tarefas e o quadro de constância são gratuitos, sem contagem regressiva de teste e sem recurso que trava no meio do foco. O plano pago existe para estatísticas de longo prazo e integrações avançadas.',
  },
  {
    q: 'Funciona se eu trabalho em equipe?',
    a: 'Sim. Uma sala silenciosa compartilha só o cronômetro e os blocos concluídos de cada pessoa — não há chat, câmera ou microfone. A ideia é a companhia silenciosa, não uma reunião.',
  },
  {
    q: 'Perco meu histórico se eu parar por um mês?',
    a: 'Não. O quadro de constância guarda o trimestre inteiro, buracos incluídos. Os buracos são parte do dado: eles mostram quais semanas do calendário te derrubam, e isso vale tanto quanto uma sequência longa.',
  },
  {
    q: 'Isso não é só um cronômetro que já tem no celular?',
    a: 'Um cronômetro conta o tempo. Focus conta rodadas por área, guarda o bloco com nome, escurece a tela durante o foco e transforma o trimestre em uma imagem. A diferença não é medir — é lembrar.',
  },
]

function ItemAccordion({
  item,
  ativa,
  onToggle,
}: {
  item: FaqItem
  ativa: boolean
  onToggle: () => void
}) {
  const corpoRef = useRef<HTMLDivElement>(null)
  const [altura, setAltura] = useState(0)

  useEffect(() => {
    if (corpoRef.current) {
      setAltura(corpoRef.current.scrollHeight)
    }
  }, [ativa])

  return (
    <div className="border-t border-gray-200/80 py-6 last:border-b">
      <button
        onClick={onToggle}
        aria-expanded={ativa}
        className="flex w-full cursor-pointer items-center justify-between gap-6 text-left transition-colors"
      >
        <span className="display text-[18px] font-bold tracking-[-0.015em] text-gray-950 transition-colors hover:text-blue-600 md:text-[20px]">
          {item.q}
        </span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-200 ${
            ativa ? 'bg-gray-950 text-white' : 'bg-[#eaebe8] text-gray-800'
          }`}
        >
          <Plus
            size={16}
            strokeWidth={2.4}
            className={`transition-transform duration-200 ${ativa ? 'rotate-45' : ''}`}
          />
        </span>
      </button>

      <div
        ref={corpoRef}
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{ maxHeight: ativa ? `${altura}px` : '0px', opacity: ativa ? 1 : 0 }}
      >
        <p className="mt-3.5 max-w-[58ch] text-pretty text-[15px] leading-[1.65] text-gray-600 md:text-[15.5px]">
          {item.a}
        </p>
      </div>
    </div>
  )
}

export function PerguntasFaq() {
  const [aberta, setAberta] = useState<number | null>(0)

  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">
          {/* Coluna da Esquerda: Título com Tag Amarela e Descrição */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <h2
                className="headline text-gray-950"
                style={{ fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.12 }}
              >
                Perguntas{' '}
                <span className="inline-block rounded-[10px] bg-[#f5ba42] px-2.5 py-0.5 text-gray-950">
                  honestas
                </span>
              </h2>

              <p className="mt-5 max-w-[34ch] text-pretty text-[15.5px] leading-[1.6] text-gray-600">
                As que a gente ouve com mais frequência — e as respostas que a gente daria num café.
              </p>
            </Reveal>
          </div>

          {/* Coluna da Direita: Lista de Perguntas */}
          <Reveal atraso={0.1}>
            <div>
              {FAQ_ITEMS.map((item, idx) => (
                <ItemAccordion
                  key={item.q}
                  item={item}
                  ativa={aberta === idx}
                  onToggle={() => setAberta(aberta === idx ? null : idx)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
