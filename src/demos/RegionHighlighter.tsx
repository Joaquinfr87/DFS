import { useState, useRef } from 'react'
import { Patrones, Nodo } from '../lib/patrones'

const ROWS = 8
const COLS = 8
const COLORS = ['#3b82f6', '#ef4444', '#22c55e', '#eab308', '#a855f7']

function randomGrid(): Nodo[][] {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => new Nodo(Math.floor(Math.random() * COLORS.length)))
  )
}

export default function DFSTrace() {
  const [grid, setGrid] = useState<Nodo[][]>(randomGrid)
  const [order, setOrder] = useState<number[][]>(() =>
    Array.from({ length: ROWS }, () => Array(COLS).fill(0))
  )
  const [running, setRunning] = useState(false)
  const [step, setStep] = useState(0)
  const orderRef = useRef<number[][]>(Array.from({ length: ROWS }, () => Array(COLS).fill(0)))

  function runDFS(i: number, j: number) {
    if (running) return
    setRunning(true)
    setStep(0)

    const empty = Array.from({ length: ROWS }, () => Array(COLS).fill(0))
    orderRef.current = empty
    setOrder(empty)

    const copy = grid.map(row => row.map(n => new Nodo(n.valor)))
    const targetVal = copy[i][j].valor
    const patron = new Patrones(copy, n => (n.valor as number) === targetVal)

    const visitados: [number, number, number][] = []
    let counter = 0

    patron.evaluarCelda = (r: number, c: number, mod: (n: Nodo) => Nodo) => {
      const mat = patron.matriz
      if (r < 0 || c < 0 || r >= mat.length || c >= mat[0].length) return
      if (mat[r][c].evaluado) return
      if (!patron.condicion(mat[r][c])) return
      counter++
      visitados.push([r, c, counter])
      mat[r][c] = mod(mat[r][c])
      mat[r][c].visitado()
      for (const [dr, dc] of patron.dirs)
        patron.evaluarCelda(r + dr, c + dc, mod)
    }

    patron.evaluarCelda(i, j, n => n)

    let idx = 0
    const interval = setInterval(() => {
      if (idx >= visitados.length) {
        clearInterval(interval)
        setRunning(false)
        return
      }
      const [r, c, num] = visitados[idx]
      orderRef.current[r][c] = num
      setOrder(orderRef.current.map(row => [...row]))
      setStep(num)
      idx++
    }, 100)
  }

  function reset() {
    setGrid(randomGrid())
    setOrder(Array.from({ length: ROWS }, () => Array(COLS).fill(0)))
    setRunning(false)
    setStep(0)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-white">🔍 Trazado DFS (Patrones)</h2>
      <p className="text-sm text-slate-400">
        Haz clic en una celda para ver el orden de visita del DFS paso a paso
      </p>

      <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${COLS}, 48px)` }}>
        {grid.flat().map((nodo, idx) => {
          const r = Math.floor(idx / COLS)
          const c = idx % COLS
          const num = order[r][c]
          const active = num > 0
          return (
            <button
              key={idx}
              className={`w-12 h-12 rounded text-xs font-bold border-2 transition
                ${active ? 'text-white border-yellow-300' : 'border-slate-600'}
                ${!running ? 'hover:brightness-110' : ''}`}
              style={{
                background: active
                  ? `hsl(${220 - (num / (ROWS * COLS)) * 180}, 80%, 45%)`
                  : COLORS[nodo.valor as number] + '99',
                opacity: active ? 1 : 0.7,
              }}
              disabled={running}
              onClick={() => runDFS(r, c)}
            >
              {num || ''}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-4 text-sm">
        <span className="text-slate-400">Paso: <strong className="text-white">{step}</strong></span>
        <button
          className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 text-sm"
          onClick={reset}
        >
          Nueva matriz
        </button>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed max-w-md">
        El número en cada celda indica el orden en que el DFS la visitó.
        Observa cómo avanza en profundidad antes de retroceder (backtracking).
      </p>
    </div>
  )
}
