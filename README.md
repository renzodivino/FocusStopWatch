# Focus — Pomodoro para estudantes

Um cronômetro Pomodoro para estudantes — 25 minutos de cada vez, o semestre inteiro.

Front-end em **React 19 + TypeScript + Tailwind CSS v4** (Vite). Design monocromático
baseado no brief `Focus — Pomodoro for students.pdf`.

## Estrutura

Clone fiel do design system (`design/design-system/` + ui_kits do zip de referência).

- **Site** (`src/site/`) — 4 páginas, monocromático (violeta remapeado para cinza,
  como no `Focus Site.html`): Home (PT), Method, Pricing, Get started.
- **App** (`src/app/`, rota `/#app`) — violeta = sessão de foco; shell com sidebar:
  - **Timer** — dial que esvazia, quiet mode (o app inteiro escurece durante o
    foco), fila do dia com tarefa amarrada à sessão.
  - **Tasks** — study queue com estimativa em pomodoros.
  - **Stats** — pomodoros no semestre, streak grid de 12 semanas, semana em
    barras, tempo por matéria.
  - **Settings** — durações, auto-início, chime, dim, meta diária.

Persistência atual em `localStorage` (`focus:v1`). Back-end a definir.

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + build de produção
```
