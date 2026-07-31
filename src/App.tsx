import { useEffect, useState } from 'react'
import { SiteShell } from './site/SiteShell'
import type { Pagina } from './site/SiteShell'
import { Home } from './site/Home'
import { Method } from './site/Method'
import { Pricing } from './site/Pricing'
import { Signup } from './site/Signup'
import { FocusApp } from './app/FocusApp'

type Rota = 'site' | 'app'

function rotaAtual(): Rota {
  return window.location.hash === '#app' ? 'app' : 'site'
}

export default function App() {
  const [rota, setRota] = useState<Rota>(rotaAtual)
  const [pagina, setPagina] = useState<Pagina>('Home')

  useEffect(() => {
    const aoMudar = () => setRota(rotaAtual())
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pagina, rota])

  const irParaApp = () => {
    window.location.hash = '#app'
  }

  const irParaSite = () => {
    window.location.hash = ''
  }

  if (rota === 'app') {
    return <FocusApp onVoltar={irParaSite} />
  }

  return (
    <SiteShell pagina={pagina} setPagina={setPagina} onComecar={irParaApp}>
      {pagina === 'Home' && <Home setPagina={setPagina} />}
      {pagina === 'Method' && <Method setPagina={setPagina} />}
      {pagina === 'Pricing' && <Pricing setPagina={setPagina} />}
      {pagina === 'Get started' && <Signup />}
    </SiteShell>
  )
}
