import { Reveal } from './motion'

export function AppPreview() {
  return (
    <section className="relative -mt-16 md:-mt-28 px-4 pb-12 z-20">
      <Reveal>
        <div className="mx-auto max-w-[980px] overflow-hidden rounded-[28px] border border-gray-200/90 bg-white p-6 md:p-10 shadow-xl">
          {/* Header da janela com 3 pontos */}
          <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
            </div>
            <span className="font-mono text-[12px] text-gray-400 tracking-tight">
              focus · rodada em andamento
            </span>
          </div>

          {/* Conteúdo: Mostrador à esquerda e Tarefas à direita */}
          <div className="mt-8 grid items-center gap-8 md:grid-cols-[280px_1fr] md:gap-14">
            {/* Lado Esquerdo: Mostrador */}
            <div className="flex flex-col items-center justify-center text-center md:items-start md:text-left">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-gray-400">
                FOCO · 3 DE 6
              </span>
              <div className="my-2 font-mono text-[56px] md:text-[64px] font-extrabold tracking-tight text-gray-950 leading-none">
                14:02
              </div>
              <span className="text-[13.5px] font-medium text-gray-500">
                Refatorar o auth · Dev
              </span>
            </div>

            {/* Lado Direito: Lista de tarefas com pills de conclusão */}
            <div className="flex flex-col gap-3">
              {/* Tarefa 1 (Ativa com fundo creme claro) */}
              <div className="flex items-center justify-between rounded-[18px] border border-[#edd5b5]/70 bg-[#fbf6ec] px-5 py-4">
                <div>
                  <h4 className="text-[15px] font-bold text-gray-950 leading-snug">
                    Refatorar o auth
                  </h4>
                  <p className="text-[12.5px] font-medium text-gray-500">
                    Dev · 3 blocos
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-6 rounded-full bg-[#2e5bff]" />
                  <span className="h-2 w-6 rounded-full bg-gray-300/80" />
                  <span className="h-2 w-6 rounded-full bg-gray-300/80" />
                </div>
              </div>

              {/* Tarefa 2 */}
              <div className="flex items-center justify-between rounded-[18px] border border-gray-200/80 bg-white px-5 py-4">
                <div>
                  <h4 className="text-[15px] font-bold text-gray-950 leading-snug">
                    Ler Cap. 4 — Cinética
                  </h4>
                  <p className="text-[12.5px] font-medium text-gray-500">
                    Estudo · 2 blocos
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-6 rounded-full bg-gray-300/80" />
                  <span className="h-2 w-6 rounded-full bg-gray-300/80" />
                </div>
              </div>

              {/* Tarefa 3 */}
              <div className="flex items-center justify-between rounded-[18px] border border-gray-200/80 bg-white px-5 py-4">
                <div>
                  <h4 className="text-[15px] font-bold text-gray-950 leading-snug">
                    Treino de 10 km
                  </h4>
                  <p className="text-[12.5px] font-medium text-gray-500">
                    Físico · 2 blocos
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-6 rounded-full bg-[#2e5bff]" />
                  <span className="h-2 w-6 rounded-full bg-[#2e5bff]" />
                </div>
              </div>

              <p className="mt-1 text-center md:text-left text-[12px] text-gray-400">
                Categoria é livre: estudo, código, treino, o que você chamar.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
