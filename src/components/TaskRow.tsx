interface TaskRowProps {
  titulo: string
  categoria?: string
  materia?: string
  feitas: number
  estimadas: number
  ativa?: boolean
  concluida?: boolean
  inverso?: boolean
  onSelect?: () => void
  onToggle?: () => void
}

export function TaskRow({
  titulo,
  categoria,
  materia,
  feitas,
  estimadas,
  ativa = false,
  concluida = false,
  inverso = false,
  onSelect,
  onToggle,
}: TaskRowProps) {
  return (
    <div
      onClick={onSelect}
      className={`flex items-center gap-4 rounded-2xl border p-5 transition-all duration-200 ${
        onSelect ? 'cursor-pointer' : ''
      } ${concluida ? 'opacity-55' : ''} ${
        ativa
          ? 'border-violet-600 shadow-[0_0_0_3px_var(--color-violet-50)]'
          : inverso
            ? 'border-white/[0.14] hover:border-white/30'
            : 'border-gray-200 bg-white shadow-xs hover:-translate-y-px hover:shadow-s'
      } ${inverso ? 'bg-white/[0.045]' : 'bg-white'} ${ativa && inverso ? 'bg-white/10' : ''}`}
    >
      <button
        aria-label={concluida ? 'Desmarcar como concluída' : 'Marcar como concluída'}
        onClick={(e) => {
          e.stopPropagation()
          onToggle?.()
        }}
        className={`grid h-[22px] w-[22px] shrink-0 cursor-pointer place-items-center rounded-full border text-xs leading-none text-white transition-colors duration-150 ${
          concluida
            ? 'border-gray-950 bg-gray-950'
            : inverso
              ? 'border-white/40 bg-transparent'
              : 'border-gray-300 bg-transparent'
        }`}
      >
        {concluida ? '✓' : ''}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <div
            className={`truncate text-[15px] font-medium ${
              inverso ? 'text-white' : 'text-gray-950'
            } ${concluida ? 'line-through' : ''}`}
          >
            {titulo}
          </div>
          {categoria && (
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium tracking-wide uppercase ${
                categoria === 'dev'
                  ? 'bg-emerald-500/10 text-emerald-600'
                  : categoria === 'fisico'
                    ? 'bg-amber-500/10 text-amber-600'
                    : categoria === 'xadrez'
                      ? 'bg-purple-500/10 text-purple-600'
                      : 'bg-blue-500/10 text-blue-600'
              }`}
            >
              {categoria}
            </span>
          )}
        </div>
        {materia && (
          <div className={`mt-0.5 text-xs ${inverso ? 'text-white/60' : 'text-gray-500'}`}>
            {materia}
          </div>
        )}
      </div>
      <div className="flex shrink-0 gap-1" aria-label={`${feitas} de ${estimadas} rodadas`}>
        {Array.from({ length: estimadas }, (_, i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-full ${
              i < feitas
                ? inverso ? 'bg-white' : 'bg-violet-600'
                : inverso ? 'bg-white/[0.16]' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
      <span
        className={`digits min-w-[34px] shrink-0 text-right text-xs ${
          inverso ? 'text-white/60' : 'text-gray-500'
        }`}
      >
        {feitas}/{estimadas}
      </span>
    </div>
  )
}
