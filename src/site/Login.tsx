import { useState } from 'react'
import type { Pagina } from './SiteShell'
import { Section } from './Section'
import { Azul } from './decor'
import { InputDS } from '../components/Forms'
import { entrar } from '../lib/auth'

export function Login({ setPagina }: { setPagina: (p: Pagina) => void }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function aoEnviar(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    try {
      await entrar(email, senha)
      window.location.hash = '#app'
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro ao entrar')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Section apertada className="pt-20">
      <div className="mx-auto max-w-[720px] text-center">
        <div className="eyebrow text-gray-500">Entrar</div>
        <h1 className="headline mt-5 text-[38px] text-gray-950 md:text-[52px]">
          De volta à
          <br />
          <Azul>sua rodada</Azul>
        </h1>
        <p className="mx-auto mt-6 max-w-[42ch] text-pretty text-[16px] leading-[1.6] text-gray-600">
          Entre com o e-mail acadêmico que você usou no cadastro.
        </p>
      </div>

      <form
        onSubmit={aoEnviar}
        className="mx-auto mt-12 max-w-[440px] rounded-[24px] border border-gray-200 bg-white p-8 shadow-m"
      >
        <InputDS
          rotulo="E-mail acadêmico"
          type="email"
          placeholder="ana@usp.br"
          valor={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="mt-5">
          <InputDS
            rotulo="Senha"
            type="password"
            placeholder="••••••"
            valor={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>
        {erro && (
          <p role="alert" className="mt-4 rounded-[10px] bg-rose-100 px-4 py-3 text-[13.5px] font-medium text-gray-950">
            {erro}
          </p>
        )}
        <button
          type="submit"
          disabled={enviando}
          className="mt-7 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-gray-950 px-7 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-gray-800 active:scale-[0.985] disabled:cursor-default disabled:opacity-60"
        >
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
        <p className="mt-5 text-center text-[13.5px] text-gray-600">
          Ainda não tem conta?{' '}
          <button
            type="button"
            onClick={() => setPagina('Get started')}
            className="cursor-pointer font-semibold text-blue-600 hover:underline"
          >
            Monte a sua primeira rodada
          </button>
        </p>
      </form>
    </Section>
  )
}
