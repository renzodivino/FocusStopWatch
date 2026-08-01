import type { CSSProperties, ReactNode } from 'react'

type Tom = 'page' | 'cream' | 'blue' | 'inverse'

const TONS: Record<Tom, string> = {
  page: 'bg-transparent',
  cream: 'rounded-[28px] bg-cream-100',
  blue: 'relative overflow-hidden rounded-[28px] bg-blue-600 text-white',
  inverse: 'rounded-[28px] bg-gray-950 text-white',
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
      className={`px-6 md:px-10 ${apertada ? 'py-14 md:py-16' : 'py-16 md:py-24'} ${TONS[tom]} ${className}`}
      style={style}
    >
      <div className="relative mx-auto max-w-[1180px]">{children}</div>
    </section>
  )
}
