interface DotsProps {
  total: number
  feitas: number
  escuro?: boolean
}

export function Dots({ total, feitas, escuro = false }: DotsProps) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-2 w-2 rounded-full ${
            i < feitas
              ? escuro ? 'bg-white' : 'bg-ink'
              : escuro ? 'border border-white/40' : 'border border-ink/30'
          }`}
        />
      ))}
    </div>
  )
}
