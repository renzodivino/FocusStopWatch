interface StatProps {
  valor: string
  rotulo: string
  grande?: boolean
  inverso?: boolean
  centro?: boolean
}

export function Stat({ valor, rotulo, grande = false, inverso = false, centro = false }: StatProps) {
  return (
    <div className={centro ? 'text-center' : ''}>
      <div
        className={`display font-semibold tracking-tight ${
          grande ? 'text-[40px] leading-[1.18]' : 'text-[30px] leading-[1.2]'
        } ${inverso ? 'text-white' : 'text-gray-950'}`}
      >
        {valor}
      </div>
      <div
        className={`mt-2 max-w-[22ch] text-[13.5px] ${centro ? 'mx-auto' : ''} ${
          inverso ? 'text-white/70' : 'text-gray-500'
        }`}
      >
        {rotulo}
      </div>
    </div>
  )
}
