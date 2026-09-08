// audio.ts — Gerenciador e sintetizador de áudio Web Audio API para o Focus
// Funciona offline, sem dependência de arquivos externos, com zero latência.

let audioCtx: AudioContext | null = null

function obterAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  return audioCtx
}

// Desbloqueia o contexto de áudio em qualquer interação do usuário (ex: play, pause)
export function desbloquearAudio() {
  const ctx = obterAudioContext()
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {})
  }
}

interface NotaChime {
  freq: number
  inicio: number
  duracao: number
  volume: number
}

// Toca uma nota com harmônicos suaves para soar como sino/chime real e agradável
function tocarNota(ctx: AudioContext, nota: NotaChime) {
  const t0 = ctx.currentTime + nota.inicio
  const tFim = t0 + nota.duracao

  // 1. Oscilador fundamental (onda senoidal pura)
  const osc1 = ctx.createOscillator()
  const gain1 = ctx.createGain()
  osc1.type = 'sine'
  osc1.frequency.setValueAtTime(nota.freq, t0)

  // Envelope AD (Attack rápido + Decay exponencial)
  gain1.gain.setValueAtTime(0.0001, t0)
  gain1.gain.linearRampToValueAtTime(nota.volume, t0 + 0.015)
  gain1.gain.exponentialRampToValueAtTime(0.00001, tFim)

  osc1.connect(gain1)
  gain1.connect(ctx.destination)

  osc1.start(t0)
  osc1.stop(tFim)

  // 2. Harmônico superior suave (2x frequência para dar brilho de sino)
  const osc2 = ctx.createOscillator()
  const gain2 = ctx.createGain()
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(nota.freq * 2, t0)

  gain2.gain.setValueAtTime(0.0001, t0)
  gain2.gain.linearRampToValueAtTime(nota.volume * 0.28, t0 + 0.01)
  gain2.gain.exponentialRampToValueAtTime(0.00001, t0 + nota.duracao * 0.6)

  osc2.connect(gain2)
  gain2.connect(ctx.destination)

  osc2.start(t0)
  osc2.stop(t0 + nota.duracao * 0.6)
}

/**
 * Chime melódico e elegante para quando a sessão de FOCO terminar (25min ou outros minutos).
 * Acorde ascendente suave C5 -> E5 -> G5 -> C6 com ressonância de sino zen.
 */
export function tocarChimeFocoConcluido() {
  const ctx = obterAudioContext()
  if (!ctx) return

  if (ctx.state === 'suspended') {
    ctx.resume().then(() => executarChimeFoco(ctx)).catch(() => {})
  } else {
    executarChimeFoco(ctx)
  }
}

function executarChimeFoco(ctx: AudioContext) {
  // Sequência de 4 notas brilhantes e calorosas
  const notas: NotaChime[] = [
    { freq: 523.25, inicio: 0.0, duracao: 1.8, volume: 0.28 }, // C5
    { freq: 659.25, inicio: 0.14, duracao: 2.0, volume: 0.32 }, // E5
    { freq: 783.99, inicio: 0.28, duracao: 2.2, volume: 0.35 }, // G5
    { freq: 1046.5, inicio: 0.44, duracao: 2.6, volume: 0.4 },  // C6 (brilho final sustentado)
  ]

  notas.forEach((n) => tocarNota(ctx, n))
}

/**
 * Chime suave para quando a PAUSA terminar e for hora de voltar ao foco.
 * Duas notas descendentes discretas.
 */
export function tocarChimePausaConcluida() {
  const ctx = obterAudioContext()
  if (!ctx) return

  if (ctx.state === 'suspended') {
    ctx.resume().then(() => executarChimePausa(ctx)).catch(() => {})
  } else {
    executarChimePausa(ctx)
  }
}

function executarChimePausa(ctx: AudioContext) {
  const notas: NotaChime[] = [
    { freq: 783.99, inicio: 0.0, duracao: 1.4, volume: 0.25 },  // G5
    { freq: 523.25, inicio: 0.2, duracao: 1.8, volume: 0.3 },   // C5
  ]

  notas.forEach((n) => tocarNota(ctx, n))
}
