import type { CSSProperties, ReactNode } from 'react'

type Tom = 'page' | 'subtle' | 'inverse'

const TONS: Record<Tom, string> = {
  page: 'bg-transparent',
  subtle: 'rounded-[32px] bg-gray-50',
  inverse: 'rounded-[32px] bg-gray-900 text-white',
}

interface SectionProps {
  tom?: Tom
  apertada?: boolean
  id?: string
  className?: string
  style?: CSSProperties
  children: ReactNode
}

export function Section({ tom = 'page', apertada = false, id, className = '', style, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`px-7 ${apertada ? 'py-16' : 'py-24'} ${TONS[tom]} ${className}`}
      style={style}
    >
      <div className="mx-auto max-w-[1180px]">{children}</div>
    </section>
  )
}
