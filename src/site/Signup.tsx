import { useState } from 'react'
import { Section } from './Section'
import { Azul } from './decor'
import { AnelEstatico, CartaoPreset } from './pecas'
import { CheckboxDS, InputDS, SelectDS } from '../components/Forms'

const AREAS = ['Ciências exatas', 'Humanas', 'Biológicas', 'Engenharia', 'Direito', 'Medicina']
const METAS = ['4 rodadas · 1h40', '6 rodadas · 2h30', '8 rodadas · 3h20']

export function Signup() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [area, setArea] = useState(AREAS[0])
  const [meta, setMeta] = useState(METAS[0])
  const [destino, setDestino] = useState('')
  const [resumo, setResumo] = useState(false)

  return (
    <>
      <Section apertada className="pt-20">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="eyebrow text-gray-500">Começar</div>
          <h1 className="headline mt-5 text-[38px] text-gray-950 md:text-[52px]">
            Monte a sua
            <br />
            <Azul>primeira rodada</Azul>
          </h1>
          <p className="mx-auto mt-6 max-w-[42ch] text-pretty text-[16px] leading-[1.6] text-gray-600">
            Grátis com e-mail de estudante. Leva menos tempo do que decidir o
            que estudar.
          </p>
        </div>
      </Section>

      <Section apertada>
        <div className="mx-auto grid max-w-[1020px] items-stretch gap-6 md:grid-cols-2">
          {/* formulário */}
          <form
            className="rounded-[24px] border border-gray-200 bg-white p-8 shadow-m"
            onSubmit={(e) => {
              e.preventDefault()
              window.location.hash = '#app'
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <InputDS rotulo="Nome" placeholder="Ana" valor={nome} onChange={(e) => setNome(e.target.value)} />
              <InputDS
                rotulo="E-mail acadêmico"
                type="email"
                placeholder="ana@usp.br"
                valor={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mt-5">
              <SelectDS
                rotulo="O que você estuda?"
                opcoes={AREAS}
                valor={area}
                onChange={(e) => setArea(e.target.value)}
              />
            </div>
            <div className="mt-5">
              <SelectDS
                rotulo="Meta diária"
                opcoes={METAS}
                valor={meta}
                onChange={(e) => setMeta(e.target.value)}
              />
            </div>
            <div className="mt-5">
              <InputDS
                rotulo="Para onde você está indo?"
                multiline
                placeholder="Provas em novembro, TCC até março..."
                valor={destino}
                onChange={(e) => setDestino(e.target.value)}
              />
            </div>
            <div className="mt-5">
              <CheckboxDS
                rotulo="Quero um resumo semanal das minhas rodadas"
                marcado={resumo}
                onChange={(e) => setResumo(e.target.checked)}
              />
            </div>
            <button
              type="submit"
              className="mt-7 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-gray-950 px-7 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-gray-800 active:scale-[0.985]"
            >
              Criar minha conta
            </button>
          </form>

          {/* preview da rodada */}
          <div
            className="flex flex-col items-center justify-center gap-8 rounded-[24px] px-8 py-12"
            style={{ background: 'linear-gradient(180deg, #e6f2fb 0%, #fbfcfe 100%)' }}
          >
            <AnelEstatico rotulo="Pronto" tempo="25:00" size={220} />
            <CartaoPreset eyebrow="Clássico" nome="Primeira rodada" foco={25} pausa={10} longa={15} rodadas={4} className="w-full max-w-[380px]" />
            <p className="max-w-[34ch] text-center text-[13.5px] leading-[1.55] text-gray-500">
              É esta a rodada que você começa. Dá para renomear e ajustar depois
              — mas não precisa.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
