import { Botao, IconeBotao } from './Button'

interface TimerControlsProps {
  rodando: boolean
  onToggle: () => void
  onReset: () => void
  onSkip: () => void
  inverso?: boolean
}

export function TimerControls({ rodando, onToggle, onReset, onSkip, inverso = false }: TimerControlsProps) {
  return (
    <div className="flex items-center gap-3">
      <IconeBotao
        variante={inverso ? 'glass' : 'outline'}
        tamanho={48}
        rotulo="Reset session"
        onClick={onReset}
      >
        ↺
      </IconeBotao>
      <Botao
        variante={inverso ? 'glass' : 'primary'}
        tamanho="lg"
        onClick={onToggle}
        className="min-w-[168px]"
      >
        {rodando ? 'Pause' : 'Start focus'}
      </Botao>
      <IconeBotao
        variante={inverso ? 'glass' : 'outline'}
        tamanho={48}
        rotulo="Skip to next session"
        onClick={onSkip}
      >
        ⇥
      </IconeBotao>
    </div>
  )
}
