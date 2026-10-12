import type { FaseId } from '../lib/types'

const ROTULOS: Record<FaseId, string> = {
  foco: 'Focus',
  pausaCurta: 'Short break',
  pausaLonga: 'Long break',
}

const ORDEM: FaseId[] = ['foco', 'pausaCurta', 'pausaLonga']

interface SessionTabsProps {
  valor: FaseId
  onChange: (fase: FaseId) => void
  inverso?: boolean
}

export function SessionTabs({ valor, onChange, inverso = false }: SessionTabsProps) {
  return (
    <div
      role="tablist"
      className={`inline-flex gap-0.5 rounded-full p-1 ${
        inverso ? 'border border-white/[0.14] bg-white/10' : 'border border-transparent bg-gray-100'
      }`}
    >
      {ORDEM.map((fase) => {
        const ativa = fase === valor
        return (
          <button
            key={fase}
            role="tab"
            aria-selected={ativa}
            onClick={() => onChange(fase)}
            className={`h-[38px] cursor-pointer whitespace-nowrap rounded-full px-5 text-[13.5px] font-medium transition-colors duration-150 ${
              ativa
                ? inverso
                  ? 'bg-white text-gray-950'
                  : 'bg-white text-gray-950 shadow-xs'
                : inverso
                  ? 'text-white/70 hover:text-white'
                  : 'text-gray-500 hover:text-gray-950'
            }`}
          >
            {ROTULOS[fase]}
          </button>
        )
      })}
    </div>
  )
}
