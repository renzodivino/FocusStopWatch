import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

function reduzMovimento(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* Scroll suave da landing — Lenis sincronizado ao ticker do GSAP.
   Uma instância só, na raiz; o app logado (#app) não passa por aqui.
   Com prefers-reduced-motion a duração cai para 0.4 em vez de desligar:
   os saltos de âncora dependem da instância viva. */
export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: reduzMovimento() ? 0.4 : 1.7,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.6,
    })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (tempo: number) => lenis.raf(tempo * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
}

/* Salto de página: imediato, senão cada navegação animaria do fim ao topo */
export function irAoTopo() {
  if (window.__lenis) {
    window.__lenis.scrollTo(0, { immediate: true })
  } else {
    window.scrollTo(0, 0)
  }
}

interface RevealProps {
  children: ReactNode
  atraso?: number
  className?: string
}

/* Fade + 16px de subida quando o bloco entra no viewport, uma vez só */
export function Reveal({ children, atraso = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduzMovimento()) return
    const anim = gsap.fromTo(
      el,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        delay: atraso,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      },
    )
    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
    }
  }, [atraso])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

interface ParallaxProps {
  children: ReactNode
  /* fração do deslocamento em relação ao centro do viewport (0.08–0.19) */
  forca?: number
  /* deslocamento máximo em px (78–130) */
  teto?: number
  className?: string
}

/* Parallax pelo centro do viewport, com teto — só em elemento decorativo,
   nunca em texto. Marcas menores levam força maior; cards, menor. */
export function Parallax({ children, forca = 0.1, teto = 96, className = '' }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduzMovimento()) return
    let raf = 0
    const atualizar = () => {
      const r = el.getBoundingClientRect()
      const centro = r.top + r.height / 2 - window.innerHeight / 2
      const y = Math.max(-teto, Math.min(teto, -centro * forca))
      el.style.transform = `translate3d(0, ${y}px, 0)`
      raf = requestAnimationFrame(atualizar)
    }
    raf = requestAnimationFrame(atualizar)
    return () => cancelAnimationFrame(raf)
  }, [forca, teto])
  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}
