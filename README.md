# Focus — Pomodoro para estudantes

Um cronômetro Pomodoro para estudantes — 25 minutos de cada vez, o semestre inteiro.

Front-end em **React 19 + TypeScript + Tailwind CSS v4** (Vite). Design monocromático
baseado no brief `Focus — Pomodoro for students.pdf`.

## Estrutura

- **Landing** (`src/landing/`) — página de apresentação: hero com o anel, presets
  nomeados, fila de estudo, quadro de constância.
- **App** (`src/app/`) — o produto em si, em quatro abas:
  - **Timer** — o anel, nome da rodada editável, modo silencioso (a sala escurece
    durante o foco). Rodada interrompida não conta.
  - **Fila** — tarefas estimadas em rodadas; a próxima está sempre no topo.
  - **Estatísticas** — rodadas no semestre, dias seguidos e o quadro de constância
    (12 semanas).
  - **Ajustes** — presets (clássico: 25/10/15, 4 rodadas), som, notificações,
    modo silencioso.

Persistência atual em `localStorage` (`focus:v1`). Back-end a definir.

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + build de produção
```
