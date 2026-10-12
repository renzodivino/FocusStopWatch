export function formatarTempo(totalSegundos: number): string {
  const h = Math.floor(totalSegundos / 3600)
  const m = Math.floor((totalSegundos % 3600) / 60)
  const s = totalSegundos % 60
  const mm = m.toString().padStart(2, '0')
  const ss = s.toString().padStart(2, '0')
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

export function hojeISO(data = new Date()): string {
  const y = data.getFullYear()
  const m = (data.getMonth() + 1).toString().padStart(2, '0')
  const d = data.getDate().toString().padStart(2, '0')
  return `${y}-${m}-${d}`
}
