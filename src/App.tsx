import { useEffect, useState } from 'react'
import { SiteShell } from './site/SiteShell'
import type { Pagina } from './site/SiteShell'
import { Home } from './site/Home'
import { Method } from './site/Method'
import { Pricing } from './site/Pricing'
import { Signup } from './site/Signup'
import { Login } from './site/Login'
import { FocusApp } from './app/FocusApp'
import { irAoTopo } from './site/motion'

/* Roteamento por hash: cada página do site tem URL própria; #app abre o timer */
const HASH_POR_PAGINA: Record<Pagina, string> = {
  Home: '',
  Method: '#metodo',
  Pricing: '#planos',
  'Get started': '#comecar',
  Login: '#entrar',
}

type Rota = { tipo: 'app' } | { tipo: 'site'; pagina: Pagina }

function rotaAtual(): Rota {
  const hash = window.location.hash
  if (hash.startsWith('#app')) {
    return { tipo: 'app' }
  }
  switch (hash) {
    case '#metodo':
      return { tipo: 'site', pagina: 'Method' }
    case '#planos':
      return { tipo: 'site', pagina: 'Pricing' }
    case '#comecar':
      return { tipo: 'site', pagina: 'Get started' }
    case '#entrar':
      return { tipo: 'site', pagina: 'Login' }
    default:
      return { tipo: 'site', pagina: 'Home' }
  }
}

export default function App() {
  const [rota, setRota] = useState<Rota>(rotaAtual)

  useEffect(() => {
    const aoMudar = () => {
      setRota(rotaAtual())
      irAoTopo()
    }
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  const setPagina = (p: Pagina) => {
    window.location.hash = HASH_POR_PAGINA[p]
    setRota({ tipo: 'site', pagina: p })
    irAoTopo()
  }

  const irParaSite = () => {
    window.location.hash = ''
  }

  if (rota.tipo === 'app') {
    return <FocusApp onVoltar={irParaSite} />
  }

  return (
    <SiteShell pagina={rota.pagina} setPagina={setPagina} onComecar={() => (window.location.hash = '#app')}>
      {rota.pagina === 'Home' && <Home setPagina={setPagina} />}
      {rota.pagina === 'Method' && <Method setPagina={setPagina} />}
      {rota.pagina === 'Pricing' && <Pricing setPagina={setPagina} />}
      {rota.pagina === 'Get started' && <Signup />}
      {rota.pagina === 'Login' && <Login setPagina={setPagina} />}
    </SiteShell>
  )
}
