import { useState } from 'react'
import { Patrones, Nodo } from '../lib/patrones'

const ROWS = 8
const COLS = 10
const COLORS = ['#3b82f6', '#22c55e', '#16a34a', '#92400e', '#9ca3af']
const NAMES = ['Agua', 'Hierba', 'Bosque', 'Montaña', 'Nieve']

function height(i: number, j: number): number {
  const d = Math.sqrt((i - 4) ** 2 + (j - 5) ** 2)
  const n = (Math.sin(i * 0.8) * Math.cos(j * 0.6) + d * 0.2 + 1) / 2
  return Math.min(4, Math.max(0, Math.floor(n * 5)))
}

function buildTerrain(): Nodo[][] {
  return Array.from({ length: ROWS }, (_, i) =>
    Array.from({ length: COLS }, (_, j) => new Nodo(height(i, j)))
  )
}

export default function WaterFlow() {
  const [grid, setGrid] = useState<Nodo[][]>(buildTerrain)
  const [flooded, setFlooded] = useState<Set<string>>(new Set())

  function click(i: number, j: number) {
    const copy = grid.map(row => row.map(n => new Nodo(n.valor)))
    const h = copy[i][j].valor as number

    const patron = new Patrones(copy, n => (n.valor as number) <= h)
    patron.evaluarCelda(i, j, n => n)

    const f = new Set<string>()
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++)
        if (copy[r][c].evaluado) f.add(`${r}-${c}`)

    setFlooded(f)
  }

  function reset() {
    setGrid(buildTerrain())
    setFlooded(new Set())
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-white">💧 Inundación (Patrones)</h2>
      <p className="text-sm text-slate-400">
        Hacé clic en una celda para inundar desde allí. El agua alcanza toda
        celda con altura ≤ la fuente.
      </p>

      <div className="flex gap-2 text-xs text-slate-500">
        {NAMES.map((n, i) => (
          <span key={i} className="flex items-center gap-1">
            <span className="w-3 h-3 rounded inline-block" style={{ background: COLORS[i] }} />
            {n}
          </span>
        ))}
      </div>

      <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${COLS}, 44px)` }}>
        {grid.flat().map((nodo, idx) => {
          const r = Math.floor(idx / COLS)
          const c = idx % COLS
          const level = nodo.valor as number
          const isF = flooded.has(`${r}-${c}`)
          return (
            <button
              key={idx}
              className="w-11 h-11 rounded text-xs border transition cursor-pointer hover:brightness-110"
              style={{
                background: isF
                  ? `color-mix(in srgb, ${COLORS[level]} 40%, #06b6d4)`
                  : COLORS[level],
                borderColor: isF ? '#22d3ee' : '#475569',
                opacity: isF ? 1 : 0.7,
              }}
              onClick={() => click(r, c)}
            >
              {level}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-4 text-sm">
        <span className="text-slate-400">
          Inundado: <strong className="text-cyan-400">{flooded.size}</strong> celdas
        </span>
        <button
          className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 text-sm cursor-pointer"
          onClick={reset}
        >
          Reiniciar
        </button>
      </div>
    </div>
  )
}
