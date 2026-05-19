import { useState } from 'react'
import FloodFill from './demos/FloodFill'
import TicTacToe from './demos/TicTacToe'
import ComponentExplorer from './demos/ComponentExplorer'
import RegionHighlighter from './demos/RegionHighlighter'
import ConnectFour from './demos/ConnectFour'
import Minesweeper from './demos/Minesweeper'
import WaterFlow from './demos/WaterFlow'

const demos = [
  { key: 'connect4', label: '🟡 4 en Raya', comp: ConnectFour },
  { key: 'tictac', label: '❌ Tic-Tac-Toe N×M', comp: TicTacToe },
  { key: 'minesweeper', label: '💣 Buscaminas', comp: Minesweeper },
  { key: 'water', label: '💧 Inundación', comp: WaterFlow },
  { key: 'flood', label: '🌊 Flood Fill', comp: FloodFill },
  { key: 'components', label: '📦 Componentes', comp: ComponentExplorer },
  { key: 'region', label: '🔍 Trazado DFS', comp: RegionHighlighter },
]

export default function App() {
  const [active, setActive] = useState(demos[0].key)
  const Demo = demos.find(d => d.key === active)!.comp

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center py-8 px-4">
      <h1 className="text-2xl font-bold text-white mb-1">Algoritmos DFS</h1>
      <p className="text-sm text-slate-500 mb-6">
        Demostraciones visuales de algoritmos DFS
      </p>

      <nav className="flex gap-2 mb-8">
        {demos.map(d => (
          <button
            key={d.key}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer
              ${active === d.key
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
            onClick={() => setActive(d.key)}
          >
            {d.label}
          </button>
        ))}
      </nav>

      <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
        <Demo />
      </div>
    </div>
  )
}
