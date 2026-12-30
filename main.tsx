import { createRoot } from 'react-dom/client'
import './style.css'
import { App } from './src/App'
import { PreferencesProvider } from './src/context/PreferencesContext'
createRoot(document.getElementById('root')!).render(
  <PreferencesProvider>
    <App />
  </PreferencesProvider>,
)
