interface Passo {
  titulo: string
  descricao: string
}

export function StepList({ passos, inverso = false }: { passos: Passo[]; inverso?: boolean }) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {passos.map((p, i) => (
        <div key={p.titulo} className="flex items-start gap-4">
          <span
            className={`display grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full border text-[13.5px] font-medium ${
              inverso ? 'border-white/[0.14] text-white' : 'border-gray-300 text-gray-700'
            }`}
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          <div>
            <div className={`display text-[19px] font-semibold ${inverso ? 'text-white' : 'text-gray-950'}`}>
              {p.titulo}
            </div>
            <p className={`mt-1.5 text-[13.5px] leading-relaxed ${inverso ? 'text-white/70' : 'text-gray-500'}`}>
              {p.descricao}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
