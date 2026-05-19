import { useState } from 'react'
import { Patrones, Nodo } from '../lib/patrones'

const COLORS = ['#3b82f6', '#ef4444', '#22c55e', '#eab308', '#a855f7', '#ec4899']
const ROWS = 8
const COLS = 8

function randomGrid(): Nodo[][] {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => new Nodo(Math.floor(Math.random() * COLORS.length)))
  )
}

export default function FloodFill() {
  const [grid, setGrid] = useState<Nodo[][]>(randomGrid)
  const [selectedColor, setSelectedColor] = useState(0)

  function floodFill(i: number, j: number, newVal: number) {
    const copy = grid.map(row => row.map(n => new Nodo(n.valor)))
    const targetVal = copy[i][j].valor
    if (targetVal === newVal) return

    const patron = new Patrones(copy, n => (n.valor as number) === targetVal)
    patron.evaluarCelda(i, j, n => { n.valor = newVal; return n })
    setGrid(copy)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-white">🌊 Flood Fill (Patrones)</h2>
      <p className="text-sm text-slate-400">Selecciona un color y haz clic en una celda para rellenar la región conectada</p>

      <div className="flex gap-2">
        {COLORS.map((c, idx) => (
          <button
            key={idx}
            className={`w-8 h-8 rounded-full border-2 transition ${selectedColor === idx ? 'border-white scale-110' : 'border-transparent'}`}
            style={{ background: c }}
            onClick={() => setSelectedColor(idx)}
          />
        ))}
      </div>

      <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${COLS}, 48px)` }}>
        {grid.flat().map((nodo, idx) => {
          const r = Math.floor(idx / COLS)
          const c = idx % COLS
          return (
            <button
              key={idx}
              className="w-12 h-12 rounded border border-slate-600 transition hover:brightness-110"
              style={{ background: COLORS[nodo.valor as number] }}
              onClick={() => floodFill(r, c, selectedColor)}
            />
          )
        })}
      </div>

      <button
        className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 text-sm"
        onClick={() => setGrid(randomGrid())}
      >
        Nueva matriz
      </button>
    </div>
  )
}
