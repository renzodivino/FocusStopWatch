interface StatProps {
  valor: string
  rotulo: string
  grande?: boolean
  inverso?: boolean
}

export function Stat({ valor, rotulo, grande = false, inverso = false }: StatProps) {
  return (
    <div>
      <div
        className={`digits font-medium ${grande ? 'text-5xl' : 'text-4xl'} ${
          inverso ? 'text-white' : 'text-gray-950'
        }`}
      >
        {valor}
      </div>
      <div className={`mt-2 text-[13.5px] ${inverso ? 'text-white/70' : 'text-gray-500'}`}>
        {rotulo}
      </div>
    </div>
  )
}
