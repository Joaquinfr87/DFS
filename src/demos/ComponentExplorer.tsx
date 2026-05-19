import { useState, useMemo } from 'react'
import { Patrones, Nodo } from '../lib/patrones'

const ROWS = 10
const COLS = 10

const COMPONENT_COLORS = [
  '#3b82f6', '#ef4444', '#22c55e', '#eab308',
  '#a855f7', '#ec4899', '#14b8a6', '#f97316',
  '#6366f1', '#84cc16',
]

function findComponents(active: boolean[][]): { grid: Nodo[][]; total: number } {
  const grid: Nodo[][] = active.map(row =>
    row.map(a => new Nodo(a ? 1 : 0))
  )

  let compId = 1
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c].valor !== 1 || grid[r][c].evaluado) continue
      const patron = new Patrones(grid, n => (n.valor as number) === 1)
      // Siguiente valor libre para ids de componente (empezamos en 2)
      const id = compId + 1
      patron.evaluarCelda(r, c, n => { n.valor = id; return n })
      compId++
    }
  }

  return { grid, total: compId - 1 }
}

export default function ComponentExplorer() {
  const [active, setActive] = useState<boolean[][]>(() =>
    Array.from({ length: ROWS }, () =>
      Array.from({ length: COLS }, () => Math.random() > 0.6)
    )
  )

  const { grid, total } = useMemo(() => findComponents(active), [active])

  function toggle(r: number, c: number) {
    setActive(prev => {
      const next = prev.map(row => [...row])
      next[r][c] = !next[r][c]
      return next
    })
  }

  function randomize() {
    setActive(
      Array.from({ length: ROWS }, () =>
        Array.from({ length: COLS }, () => Math.random() > 0.6)
      )
    )
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-white">📦 Componentes Conexos (Patrones)</h2>
      <p className="text-sm text-slate-400">
        {total === 0
          ? 'No hay componentes — haz clic para activar celdas'
          : `${total} componente${total > 1 ? 's' : ''} conectado${total > 1 ? 's' : ''}`}
      </p>

      <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${COLS}, 36px)` }}>
        {grid.flat().map((nodo, idx) => {
          const r = Math.floor(idx / COLS)
          const c = idx % COLS
          const id = nodo.valor as number
          const isActive = id > 1
          const colorIdx = isActive ? (id - 2) % COMPONENT_COLORS.length : -1
          return (
            <button
              key={idx}
              className={`w-9 h-9 rounded border transition text-[10px] font-bold
                ${isActive
                  ? 'border-slate-500 hover:brightness-110'
                  : 'border-slate-700 bg-slate-800/50 hover:bg-slate-700'}`}
              style={{
                background: isActive ? `${COMPONENT_COLORS[colorIdx]}99` : undefined,
                opacity: isActive ? 0.9 : 0.4,
              }}
              onClick={() => toggle(r, c)}
            >
              {isActive ? (id - 1) : ''}
            </button>
          )
        })}
      </div>

      <button
        className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 text-sm"
        onClick={randomize}
      >
        Aleatorio
      </button>
    </div>
  )
}
