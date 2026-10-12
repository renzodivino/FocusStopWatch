import { Reveal } from './motion'

const STATS_USO = [
  {
    valor: '412 mil',
    legenda: 'blocos de foco concluídos',
  },
  {
    valor: '96 mil h',
    legenda: 'medidas em estudo, código, treino e xadrez',
  },
  {
    valor: '11 mil',
    legenda: 'streaks ativos nesta semana',
  },
]

const INTEGRACOES = [
  {
    nome: 'Pomodoro',
    detalhe: 'nativo',
    dotColor: '#2e5bff',
  },
  {
    nome: 'Strava',
    detalhe: 'corrida e bike',
    dotColor: '#fc4c02',
  },
  {
    nome: 'Chess.com',
    detalhe: 'partidas',
    dotColor: '#7c3aed',
  },
  {
    nome: 'Lichess',
    detalhe: 'partidas',
    dotColor: '#101116',
  },
]

const NUMEROS_METODO = [
  {
    valor: '1987',
    legenda: 'Ano em que Francesco Cirillo amarrou um tomate a um método',
  },
  {
    valor: '25 min',
    legenda: 'O tamanho de um bloco antes que a sua cabeça peça água',
  },
  {
    valor: '1 tarefa',
    legenda: 'O que cabe em uma rodada, sem negociação',
  },
]

export function EmUsoHoje() {
  return (
    <section className="relative px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1080px]">
        {/* Cabeçalho Em uso hoje */}
        <Reveal className="text-center">
          <p className="font-mono text-[11px] md:text-xs font-bold uppercase tracking-[0.14em] text-gray-400">
            EM USO HOJE
          </p>
          <h2 className="mx-auto mt-4 max-w-[620px] text-pretty text-[22px] font-extrabold leading-snug tracking-tight text-gray-950 sm:text-[26px] md:text-[32px]">
            Ninguém aqui é caso de sucesso. São pessoas medindo o que já estavam fazendo.
          </h2>
        </Reveal>

        {/* Separador sutil */}
        <div className="my-12 border-t border-gray-200/80 md:my-16" />

        {/* Três grandes métricas */}
        <Reveal>
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3 md:gap-12">
            {STATS_USO.map((item) => (
              <div key={item.valor} className="flex flex-col items-center">
                <div className="font-extrabold tracking-tight text-gray-950 text-[42px] md:text-[54px] leading-none">
                  {item.valor}
                </div>
                <p className="mt-3.5 max-w-[24ch] text-[14px] md:text-[15px] font-medium leading-relaxed text-gray-600">
                  {item.legenda}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Separador sutil */}
        <div className="my-12 border-t border-gray-200/80 md:my-16" />

        {/* Conecta com */}
        <Reveal className="text-center">
          <p className="font-mono text-[11px] md:text-xs font-bold uppercase tracking-[0.18em] text-gray-400 mb-6">
            CONECTA COM
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {INTEGRACOES.map((item) => (
              <div
                key={item.nome}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200/90 bg-white px-4 py-2 text-[13.5px] shadow-xs transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-s"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.dotColor }}
                />
                <span className="font-bold text-gray-950">{item.nome}</span>
                <span className="text-gray-500">{item.detalhe}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Números do Método clássico */}
        <Reveal className="mt-16 md:mt-24">
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3 md:gap-12">
            {NUMEROS_METODO.map((item) => (
              <div key={item.valor} className="flex flex-col items-center">
                <div className="font-extrabold tracking-tight text-gray-950 text-[38px] md:text-[48px] leading-none">
                  {item.valor}
                </div>
                <p className="mt-3.5 max-w-[26ch] text-[14px] md:text-[15px] leading-relaxed text-gray-600">
                  {item.legenda}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
export default EmUsoHoje
