import { createRoot } from 'react-dom/client'
import { getConfig } from './services/config'
import { readDatabase, saveDatabase } from './services/storage'
import { sampleFor } from './data/sample'
import { App } from './App'
import './styles/demo.css'

const root = createRoot(document.getElementById('root')!)

function mount() {
  const config = getConfig()
  const initial = readDatabase(config.key, () => sampleFor(config.stage))
  const stored =
    initial.source === null && initial.status === 'ready'
      ? saveDatabase(config.key, initial, initial.db)
      : initial
  root.render(<App key={config.key} config={config} initial={stored} />)
}
mount()
window.addEventListener('hashchange', mount)
