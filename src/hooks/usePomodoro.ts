import { useCallback, useEffect, useRef, useState } from 'react'
import type { FaseId, Preset } from '../lib/types'
import { FASES } from '../lib/types'
import { formatarTempo } from '../lib/time'

interface Opcoes {
  preset: Preset
  som: boolean
  notificacoes: boolean
  autoIniciar: boolean
  onFocoConcluido: () => void
  onFocoPulado?: () => void
}

function tocarSom(frequencia: number) {
  try {
    const ctx = new AudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sine'
    osc.frequency.value = frequencia
    gain.gain.value = 0.3
    osc.start()
    gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 1.4)
    osc.stop(ctx.currentTime + 1.4)
  } catch {
    // sem áudio disponível
  }
}

function notificar(titulo: string, corpo: string) {
  if (!('Notification' in window)) return
  if (Notification.permission === 'granted') {
    new Notification(titulo, { body: corpo, icon: '/focus.svg' })
  }
}

export function usePomodoro({
  preset,
  som,
  notificacoes,
  autoIniciar,
  onFocoConcluido,
  onFocoPulado,
}: Opcoes) {
  const [fase, setFase] = useState<FaseId>('foco')
  const [restante, setRestante] = useState(preset.foco * 60)
  const [duracao, setDuracao] = useState(preset.foco * 60)
  const [ativo, setAtivo] = useState(false)
  const [focosNaSessao, setFocosNaSessao] = useState(0)

  const intervaloRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const presetRef = useRef(preset)
  const somRef = useRef(som)
  const notifRef = useRef(notificacoes)
  const autoRef = useRef(autoIniciar)
  const focosRef = useRef(focosNaSessao)
  const faseRef = useRef(fase)
  const onFocoRef = useRef(onFocoConcluido)
  const onPuloRef = useRef(onFocoPulado)
  useEffect(() => { presetRef.current = preset }, [preset])
  useEffect(() => { somRef.current = som }, [som])
  useEffect(() => { notifRef.current = notificacoes }, [notificacoes])
  useEffect(() => { autoRef.current = autoIniciar }, [autoIniciar])
  useEffect(() => { focosRef.current = focosNaSessao }, [focosNaSessao])
  useEffect(() => { faseRef.current = fase }, [fase])
  useEffect(() => { onFocoRef.current = onFocoConcluido }, [onFocoConcluido])
  useEffect(() => { onPuloRef.current = onFocoPulado }, [onFocoPulado])

  const trocarFase = useCallback((nova: FaseId, autoIniciar = false) => {
    const segundos = presetRef.current[nova] * 60
    setFase(nova)
    setDuracao(segundos)
    setRestante(segundos)
    setAtivo(false)
    if (autoIniciar) {
      setTimeout(() => setAtivo(true), 800)
    }
  }, [])

  const avancarFase = useCallback(() => {
    setAtivo(false)
    if (faseRef.current === 'foco') {
      if (somRef.current) tocarSom(880)
      onFocoRef.current()
      const total = focosRef.current + 1
      setFocosNaSessao(total)
      const proxima: FaseId =
        total % presetRef.current.rodadas === 0 ? 'pausaLonga' : 'pausaCurta'
      if (notifRef.current) {
        notificar('Round complete', `Time for a ${FASES[proxima].label.toLowerCase()}.`)
      }
      trocarFase(proxima, autoRef.current)
    } else {
      if (somRef.current) tocarSom(660)
      if (notifRef.current) notificar("Break's over", 'Back to focus.')
      trocarFase('foco', autoRef.current)
    }
  }, [trocarFase])

  useEffect(() => {
    if (!ativo) return
    intervaloRef.current = setInterval(() => {
      setRestante((prev) => {
        if (prev <= 1) {
          if (intervaloRef.current) clearInterval(intervaloRef.current)
          setTimeout(() => avancarFase(), 0)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => {
      if (intervaloRef.current) clearInterval(intervaloRef.current)
    }
  }, [ativo, avancarFase])

  // preset editado com o timer parado: realinha o tempo da fase atual
  useEffect(() => {
    if (ativo) return
    const segundos = preset[fase] * 60
    setDuracao(segundos)
    setRestante(segundos)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset.id, preset.foco, preset.pausaCurta, preset.pausaLonga])

  useEffect(() => {
    document.title = ativo
      ? `${formatarTempo(restante)} · ${FASES[fase].label} — Focus`
      : 'Focus — Pomodoro for students'
    return () => {
      document.title = 'Focus — Pomodoro for students'
    }
  }, [restante, fase, ativo])

  const iniciar = useCallback(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
    setAtivo(true)
  }, [])

  const pausar = useCallback(() => setAtivo(false), [])

  // regra inteira: rodada interrompida não conta
  const resetar = useCallback(() => {
    setAtivo(false)
    setRestante(duracao)
  }, [duracao])

  const pular = useCallback(() => {
    setAtivo(false)
    if (faseRef.current === 'foco') {
      onPuloRef.current?.()
      const proximaEhLonga =
        (focosRef.current + 1) % presetRef.current.rodadas === 0
      trocarFase(proximaEhLonga ? 'pausaLonga' : 'pausaCurta')
    } else {
      trocarFase('foco')
    }
  }, [trocarFase])

  const selecionarFase = useCallback((nova: FaseId) => {
    trocarFase(nova)
  }, [trocarFase])

  const progresso = duracao > 0 ? (duracao - restante) / duracao : 0
  const rodadaAtual =
    (focosNaSessao % preset.rodadas) + (fase === 'foco' ? 1 : 0)

  return {
    fase,
    restante,
    ativo,
    progresso,
    rodadaAtual: Math.max(1, rodadaAtual),
    totalRodadas: preset.rodadas,
    iniciar,
    pausar,
    resetar,
    pular,
    selecionarFase,
  }
}
