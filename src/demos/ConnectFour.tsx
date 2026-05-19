import { useState } from 'react'
import { TresEnRaya } from '../lib/algoritmo-v4.js'

const ROWS = 6
const COLS = 7
const WIN = 4

function emptyBoard(): string[][] {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(''))
}

export default function ConnectFour() {
  const [board, setBoard] = useState(emptyBoard)
  const [player, setPlayer] = useState<'R' | 'Y'>('R')
  const [winner, setWinner] = useState<string | null>(null)
  const [dropping, setDropping] = useState<{ col: number; row: number } | null>(null)

  function drop(col: number) {
    if (winner || dropping) return

    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][col] === '') {
        setDropping({ col, row: r })

        setTimeout(() => {
          const next = board.map(row => [...row])
          next[r][col] = player

          const game = new TresEnRaya(ROWS, COLS, WIN)
          game.matriz = next

          if (game.evaluarJugador(player)(r, col)) {
            setBoard(next)
            setWinner(player)
            setDropping(null)
            return
          }

          if (next.every(row => row.every(c => c !== ''))) {
            setBoard(next)
            setWinner('draw')
            setDropping(null)
            return
          }

          setBoard(next)
          setPlayer(p => p === 'R' ? 'Y' : 'R')
          setDropping(null)
        }, 200)

        return
      }
    }
  }

  function reset() {
    setBoard(emptyBoard())
    setPlayer('R')
    setWinner(null)
    setDropping(null)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-lg font-semibold text-white">🟡 4 en Raya (TresEnRaya)</h2>
      <p className="text-sm text-slate-400">
        {winner
          ? winner === 'draw'
            ? '🤝 Empate!'
            : `🎉 Ganó ${winner === 'R' ? '🔴' : '🟡'} ${winner === 'R' ? 'Rojo' : 'Amarillo'}!`
          : `Turno de ${player === 'R' ? '🔴 Rojo' : '🟡 Amarillo'}`}
      </p>

      <div className="flex flex-col items-center">
        {/* Columna de botones indicadores */}
        <div className="flex gap-1 mb-1">
          {Array.from({ length: COLS }, (_, c) => (
            <button
              key={c}
              className="w-12 h-8 rounded-t text-lg hover:bg-slate-700 disabled:opacity-30 transition cursor-pointer"
              disabled={!!winner || !!dropping}
              onClick={() => drop(c)}
            >
              ▼
            </button>
          ))}
        </div>

        {/* Tablero */}
        <div className="grid gap-1 p-3 bg-blue-900/50 rounded-xl border border-blue-800"
          style={{ gridTemplateColumns: `repeat(${COLS}, 48px)` }}>
          {board.flat().map((cell, idx) => {
            const r = Math.floor(idx / COLS)
            const c = idx % COLS
            const isDropping = dropping?.col === c && dropping?.row === r
            const cellSize = 48
            return (
              <div
                key={idx}
                className="flex items-center justify-center"
                style={{ width: cellSize, height: cellSize }}
              >
                <div className={`w-10 h-10 rounded-full border-2 transition-all duration-200
                  ${cell === 'R' ? 'bg-red-500 border-red-400' : ''}
                  ${cell === 'Y' ? 'bg-yellow-400 border-yellow-300' : ''}
                  ${cell === '' && !isDropping ? 'bg-slate-700/50 border-slate-600' : ''}
                  ${isDropping ? 'bg-transparent border-slate-600' : ''}
                  ${isDropping && player === 'R' ? 'bg-red-500 border-red-400' : ''}
                  ${isDropping && player === 'Y' ? 'bg-yellow-400 border-yellow-300' : ''}
                  ${winner && cell !== '' ? 'scale-95' : ''}`}
                />
              </div>
            )
          })}
        </div>
      </div>

      <button
        className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-600 text-sm"
        onClick={reset}
      >
        Reiniciar
      </button>

      <p className="text-xs text-slate-500">
        {WIN} en línea detectado por TresEnRaya (DFS en 4 direcciones)
      </p>
    </div>
  )
}
