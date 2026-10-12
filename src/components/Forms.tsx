import type { ChangeEvent } from 'react'

const CAMPO_BASE =
  'h-12 w-full rounded-full border border-gray-200 bg-white px-4 text-[15px] text-gray-950 outline-none transition-colors duration-150 placeholder:text-gray-400 focus:border-violet-500 focus:shadow-[0_0_0_3px_var(--color-violet-50)]'

const ROTULO = 'mb-2 block text-[13.5px] font-medium leading-none text-gray-700'

interface InputDSProps {
  rotulo?: string
  placeholder?: string
  valor?: string
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  multiline?: boolean
  dica?: string
  type?: string
  onKeyDown?: (e: React.KeyboardEvent) => void
}

export function InputDS({
  rotulo,
  placeholder,
  valor,
  onChange,
  multiline = false,
  dica,
  type = 'text',
  onKeyDown,
}: InputDSProps) {
  return (
    <label className="block">
      {rotulo && <span className={ROTULO}>{rotulo}</span>}
      {multiline ? (
        <textarea
          placeholder={placeholder}
          value={valor}
          onChange={onChange}
          className={`${CAMPO_BASE} h-auto min-h-[120px] resize-y rounded-2xl px-[18px] py-3.5`}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={valor}
          onChange={onChange}
          onKeyDown={onKeyDown}
          className={CAMPO_BASE}
        />
      )}
      {dica && <span className="mt-2 block text-xs text-gray-500">{dica}</span>}
    </label>
  )
}

interface SelectDSProps {
  rotulo?: string
  opcoes: string[]
  valor?: string
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void
}

export function SelectDS({ rotulo, opcoes, valor, onChange }: SelectDSProps) {
  return (
    <label className="block">
      {rotulo && <span className={ROTULO}>{rotulo}</span>}
      <div className="relative">
        <select
          value={valor}
          onChange={onChange}
          className={`${CAMPO_BASE} cursor-pointer appearance-none pr-11`}
        >
          {opcoes.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2 text-xs text-gray-500">
          ▾
        </span>
      </div>
    </label>
  )
}

interface CheckboxDSProps {
  rotulo: string
  marcado?: boolean
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void
}

export function CheckboxDS({ rotulo, marcado = false, onChange }: CheckboxDSProps) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3">
      <input type="checkbox" checked={marcado} onChange={onChange} className="sr-only" />
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-[6px] border text-xs leading-none text-white transition-colors duration-150 ${
          marcado ? 'border-gray-950 bg-gray-950' : 'border-gray-300 bg-white'
        }`}
      >
        {marcado ? '✓' : ''}
      </span>
      <span className="text-[15px] text-gray-700">{rotulo}</span>
    </label>
  )
}
