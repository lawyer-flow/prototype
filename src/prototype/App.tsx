import type { Config } from './services/config'
import type { Stored } from './services/storage'
import { DemoContext } from './hooks/useDemo'
import { useWorkspace } from './hooks/useWorkspace'
import { Header } from './components/Header'
import { Toast } from './components/Toast'
import { Dialogs } from './dialogs/Dialogs'
import { Register } from './pages/Register'
import { Detail } from './pages/Detail'
import { Agenda } from './pages/Agenda'
const screens = { clients: Register, cases: Register, case: Detail, client: Detail, agenda: Agenda }

export function App({ config, initial }: { config: Config; initial: Stored }) {
  const workspace = useWorkspace(config, initial)
  const { ui, data } = workspace
  const Screen = screens[ui.page]
  return (
    <DemoContext.Provider value={workspace}>
      <Header />
      <div id="storage" role="alert">
        {data.notice}
      </div>
      <main id="main" className="wrap">
        <Screen key={ui.page + ui.id} />
      </main>
      <Dialogs />
      <Toast />
    </DemoContext.Provider>
  )
}
