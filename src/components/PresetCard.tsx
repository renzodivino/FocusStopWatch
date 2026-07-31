interface PresetCardProps {
  nome: string
  dono: string
  foco: number
  pausa: number
  longa: number
  rodadas: number
  selecionado?: boolean
  editavel?: boolean
  onSelect?: () => void
  onRename?: (nome: string) => void
}

export function PresetCard({
  nome,
  dono,
  foco,
  pausa,
  longa,
  rodadas,
  selecionado = false,
  editavel = false,
  onSelect,
  onRename,
}: PresetCardProps) {
  const totalMin = rodadas * foco + (rodadas - 1) * pausa + longa

  return (
    <div
      onClick={onSelect}
      className={`h-full rounded-[22px] border bg-white p-6 transition-all duration-200 ${
        onSelect ? 'cursor-pointer' : ''
      } ${
        selecionado
          ? 'border-violet-600 shadow-[0_0_0_3px_var(--color-violet-50),var(--shadow-s)]'
          : 'border-gray-200 shadow-xs hover:-translate-y-0.5 hover:shadow-m'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="eyebrow text-gray-500">{dono}</div>
          {editavel ? (
            <input
              value={nome}
              onChange={(e) => onRename?.(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="display mt-1.5 w-full border-b border-dashed border-gray-300 bg-transparent pb-0.5 text-[19px] font-semibold text-gray-950 outline-none"
            />
          ) : (
            <div className="display mt-1.5 text-[19px] font-semibold text-gray-950">{nome}</div>
          )}
        </div>
        <span
          className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border text-xs text-white ${
            selecionado ? 'border-violet-600 bg-violet-600' : 'border-gray-300 bg-transparent'
          }`}
        >
          {selecionado ? '✓' : ''}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="digits inline-flex h-7 items-center rounded-full bg-violet-50 px-3 text-xs font-medium text-violet-700">
          {foco} min foco
        </span>
        <span className="digits inline-flex h-7 items-center rounded-full bg-gray-100 px-3 text-xs font-medium text-gray-700">
          {pausa} min pausa
        </span>
        <span className="digits inline-flex h-7 items-center rounded-full bg-gray-950 px-3 text-xs font-medium text-white">
          {longa} min longa
        </span>
      </div>

      <div className="mt-5 flex items-center gap-1.5">
        {Array.from({ length: rodadas }, (_, i) => (
          <span
            key={i}
            className="h-1.5 flex-1 rounded-full"
            style={{
              background: i === rodadas - 1 ? 'var(--color-gray-950)' : 'var(--session-focus)',
              opacity: 1 - i * 0.12,
            }}
          />
        ))}
        <span className="digits ml-1.5 shrink-0 text-xs text-gray-500">
          {rodadas} rodadas · {totalMin} min
        </span>
      </div>
    </div>
  )
}
