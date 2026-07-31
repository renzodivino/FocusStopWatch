import { useEffect, useState } from 'react'
import { Landing } from './landing/Landing'
import { FocusApp } from './app/FocusApp'

type Rota = 'landing' | 'app'

function rotaAtual(): Rota {
  return window.location.hash === '#app' ? 'app' : 'landing'
}

export default function App() {
  const [rota, setRota] = useState<Rota>(rotaAtual)

  useEffect(() => {
    const aoMudar = () => setRota(rotaAtual())
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  const irParaApp = () => {
    window.location.hash = '#app'
    window.scrollTo(0, 0)
  }

  const irParaLanding = () => {
    window.location.hash = ''
    window.scrollTo(0, 0)
  }

  return rota === 'app' ? (
    <FocusApp onVoltar={irParaLanding} />
  ) : (
    <Landing onComecar={irParaApp} />
  )
}
