import { useState } from 'react'
import { Patrones, Nodo } from '../lib/patrones'

const ROWS = 9
const COLS = 9
const MINES = 10

const NUM_COLORS = ['', '#3b82f6', '#22c55e', '#ef4444', '#1d4ed8', '#7c3aed', '#0891b2', '#1f2937', '#6b7280']

function initGame(): { grid: Nodo[][]; mines: Set<string> } {
  const grid: Nodo[][] = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => new Nodo(0))
  )

  // Colocar minas aleatorias
  const mines = new Set<string>()
  while (mines.size < MINES) {
    const r = Math.floor(Math.random() * ROWS)
    const c = Math.floor(Math.random() * COLS)
    mines.add(`${r}-${c}`)
  }

  // Asignar valores: -1 para mina, 0-8 para conteo
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (mines.has(`${r}-${c}`)) {
        grid[r][c].valor = -1
      } else {
        let count = 0
        for (let dr = -1; dr <= 1; dr++)
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue
            const nr = r + dr, nc = c + dc
            if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && mines.has(`${nr}-${nc}`))
              count++
          }
        grid[r][c].valor = count
      }
    }
  }

  return { grid, mines }
}

export default function Minesweeper() {
  const [{ grid, mines }, setState] = useState(initGame)
  const [revealed, setRevealed] = useState<Set<string>>(new Set())
  const [gameOver, setGameOver] = useState(false)
  const [won, setWon] = useState(false)
  const [flags, setFlags] = useState<Set<string>>(new Set())

  function reveal(r: number, c: number) {
    if (gameOver || won || revealed.has(`${r}-${c}`)) return

    const val = grid[r][c].valor as number
    if (val === -1) {
      // Perdió: revelar todas las minas
      const all = new Set(revealed)
      for (const key of mines) all.add(key)
      setRevealed(all)
      setGameOver(true)
      return
    }

    if (val > 0) {
      // Celda numerada
      setRevealed(prev => new Set(prev).add(`${r}-${c}`))
      checkWin(new Set(revealed).add(`${r}-${c}`))
      return
    }

    // Celda vacía (0): usar Patrones para revelar toda la región
    const copy = grid.map(row => row.map(n => new Nodo(n.valor)))
    const patron = new Patrones(copy, n => (n.valor as number) === 0)
    patron.evaluarCelda(r, c, n => n)

    const newRevealed = new Set(revealed)
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (copy[r][c].evaluado) {
          newRevealed.add(`${r}-${c}`)
          // Revelar también los bordes numerados
          for (let dr = -1; dr <= 1; dr++)
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr, nc = c + dc
              if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && (grid[nr][nc].valor as number) > 0)
                newRevealed.add(`${nr}-${nc}`)
            }
        }
      }
    }

    setRevealed(newRevealed)
    checkWin(newRevealed)
  }

  function toggleFlag(r: number, c: number, e: React.MouseEvent) {
    e.preventDefault()
    if (gameOver || won || revealed.has(`${r}-${c}`)) return
    setFlags(prev => {
      const next = new Set(prev)
      if (next.has(`${r}-${c}`)) next.delete(`${r}-${c}`)
      else next.add(`${r}-${c}`)
      return next
    })
  }

  function checkWin(rev: Set<string>) {
    const safe = ROWS * COLS - MINES
    if (rev.size >= safe) {
      setWon(true)
    }
  }

  function reset() {
    setState(initGame())
    setRevealed(new Set())
    setGameOver(false)
    setWon(false)
    setFlags(new Set())
  }

  const safeCells = ROWS * COLS - MINES
  const remaining = safeCells - revealed.size

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-white">💣 Buscaminas (Patrones)</h2>
      <p className="text-sm text-slate-400 max-w-md text-center">
        {gameOver
          ? '💥 Perdiste! Tocá "Nuevo juego" para reintentar'
          : won
            ? '🎉 Ganaste! Revelaste todas las celdas seguras!'
            : `Quedan ${remaining} celdas seguras • Click izquierdo para revelar • Click derecho para bandera`}
      </p>

      <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${COLS}, 40px)` }}>
        {grid.flat().map((nodo, idx) => {
          const r = Math.floor(idx / COLS)
          const c = idx % COLS
          const key = `${r}-${c}`
          const isRevealed = revealed.has(key)
          const isFlag = flags.has(key)
          const val = nodo.valor as number
          const isMine = val === -1

          return (
            <button
              key={key}
              className={`w-10 h-10 rounded text-xs font-bold border transition
                ${isRevealed
                  ? isMine
                    ? 'bg-red-500/30 border-red-500'
                    : 'bg-slate-700 border-slate-500'
                  : 'bg-slate-800 border-slate-600 hover:bg-slate-700 cursor-pointer'}
                ${gameOver && isMine ? 'bg-red-500/50 border-red-400' : ''}
                ${won ? 'border-yellow-400/50' : ''}`}
              onClick={() => reveal(r, c)}
              onContextMenu={e => toggleFlag(r, c, e)}
              disabled={isRevealed || gameOver || won}
            >
              {isFlag && !isRevealed && <span className="text-red-400">🚩</span>}
              {isRevealed && isMine && <span className="text-lg">💣</span>}
              {isRevealed && !isMine && val > 0 && (
                <span style={{ color: NUM_COLORS[val] }}>{val}</span>
              )}
              {isRevealed && val === 0 && <span className="text-slate-500">·</span>}
            </button>
          )
        })}
      </div>

      <button
        className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 text-sm cursor-pointer"
        onClick={reset}
      >
        Nuevo juego
      </button>

      <p className="text-xs text-slate-500 leading-relaxed max-w-md text-center">
        Al hacer clic en una celda vacía (sin minas vecinas), Patrones DFS revela
        toda la región conectada de celdas vacías y sus bordes numerados.
        Es el mismo algoritmo que usan los buscaminas reales.
      </p>
    </div>
  )
}
