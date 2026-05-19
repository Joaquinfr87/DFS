import { useState } from 'react'
import { TresEnRaya } from '../lib/algoritmo-v4.js'

const MAX_CELL = 64

export default function TicTacToe() {
  const [rows, setRows] = useState(3)
  const [cols, setCols] = useState(3)
  const [winCond, setWinCond] = useState(3)
  const [board, setBoard] = useState<string[][]>(
    Array.from({ length: 3 }, () => Array(3).fill(''))
  )
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X')
  const [winner, setWinner] = useState<string | null>(null)

  function initGame(r: number, c: number) {
    setBoard(Array.from({ length: r }, () => Array(c).fill('')))
    setCurrentPlayer('X')
    setWinner(null)
  }

  function updateRows(v: number) {
    const n = Math.max(2, Math.min(8, v))
    setRows(n)
    setWinCond(Math.min(winCond, Math.max(n, cols)))
    initGame(n, cols)
  }

  function updateCols(v: number) {
    const n = Math.max(2, Math.min(8, v))
    setCols(n)
    setWinCond(Math.min(winCond, Math.max(rows, n)))
    initGame(rows, n)
  }

  function updateWinCond(v: number) {
    const max = Math.max(rows, cols)
    setWinCond(Math.max(2, Math.min(max, v)))
  }

  function handleClick(r: number, c: number) {
    if (board[r][c] !== '' || winner) return
    const next = board.map(row => [...row])
    next[r][c] = currentPlayer
    setBoard(next)

    const game = new TresEnRaya(rows, cols, winCond)
    game.matriz = next

    if (game.evaluarJugador(currentPlayer)(r, c)) {
      setWinner(currentPlayer)
      return
    }

    if (next.every(row => row.every(cell => cell !== ''))) {
      setWinner('draw')
      return
    }

    setCurrentPlayer(p => p === 'X' ? 'O' : 'X')
  }

  const cellSize = Math.min(80, Math.floor(MAX_CELL * 3 / Math.max(rows, cols)))

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-white">❌ Tic-Tac-Toe N×M (DFS ⌀)</h2>

      <div className="flex gap-4 flex-wrap justify-center text-sm">
        <label className="flex items-center gap-2 text-slate-300">
          Filas:
          <input type="number" min={2} max={8} value={rows}
            className="w-14 px-2 py-1 rounded bg-slate-700 text-white text-center"
            onChange={e => updateRows(+e.target.value)} />
        </label>
        <label className="flex items-center gap-2 text-slate-300">
          Columnas:
          <input type="number" min={2} max={8} value={cols}
            className="w-14 px-2 py-1 rounded bg-slate-700 text-white text-center"
            onChange={e => updateCols(+e.target.value)} />
        </label>
        <label className="flex items-center gap-2 text-slate-300">
          En línea:
          <input type="number" min={2} max={Math.max(rows, cols)} value={winCond}
            className="w-14 px-2 py-1 rounded bg-slate-700 text-white text-center"
            onChange={e => updateWinCond(+e.target.value)} />
        </label>
      </div>

      <p className="text-sm text-slate-400">
        {winner
          ? winner === 'draw'
            ? '🤝 Empate!'
            : `🎉 Ganó ${winner}!`
          : `Turno de ${currentPlayer} — necesita ${winCond} en línea`}
      </p>

      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, ${cellSize}px)` }}>
        {board.flat().map((cell, idx) => {
          const r = Math.floor(idx / cols)
          const c = idx % cols
          return (
            <button
              key={idx}
              className={`rounded border-2 transition font-bold
                ${cell === 'X' ? 'text-blue-400 border-blue-500/50' : ''}
                ${cell === 'O' ? 'text-red-400 border-red-500/50' : ''}
                ${cell === '' && !winner ? 'border-slate-600 hover:bg-slate-700' : ''}
                ${cell === '' && winner ? 'border-slate-700' : ''}`}
              style={{ width: cellSize, height: cellSize, fontSize: cellSize * 0.45 }}
              onClick={() => handleClick(r, c)}
              disabled={cell !== '' || !!winner}
            >
              {cell}
            </button>
          )
        })}
      </div>

      <p className="text-xs text-slate-500">
        El algoritmo DFS verifica {winCond} en línea en 4 direcciones desde la última jugada
      </p>
    </div>
  )
}
