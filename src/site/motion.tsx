import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function reduzMovimento(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* Scroll suave do site — Lenis sincronizado ao ticker do GSAP.
   Com prefers-reduced-motion a duração cai para 0.4 em vez de desligar:
   os saltos de âncora dependem da instância viva. */
export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: reduzMovimento() ? 0.4 : 1.7,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1.15,
      touchMultiplier: 1.6,
    })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (tempo: number) => lenis.raf(tempo * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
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
  /* fração do scroll transferida ao elemento (8–19%) */
  forca?: number
  /* deslocamento máximo em px (96–120) */
  teto?: number
  className?: string
}

/* Parallax leve — só em elemento decorativo, nunca em texto */
export function Parallax({ children, forca = 0.12, teto = 110, className = '' }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduzMovimento()) return
    const tween = gsap.to(el, {
      y: () => -Math.min(teto, window.innerHeight * forca),
      ease: 'none',
      scrollTrigger: {
        trigger: el.parentElement ?? el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [forca, teto])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
