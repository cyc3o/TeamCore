import { createRoot } from 'react-dom/client'
import '@fontsource-variable/syne'
import '@fontsource-variable/inter'
import '@fontsource/montserrat/600.css'
import './styles.css'
import './pages.css'
import { IconContext } from '@phosphor-icons/react'
import App from './App.jsx'
import Assistant from './components/chat/Assistant.jsx'
import { catchLinks } from './router.jsx'

// A tab left open while a new version of the site went up asks for files that are gone. It loads the new version, once.
addEventListener('vite:preloadError', (e) => {
  try { if (Date.now() - (+sessionStorage.fresh || 0) < 30000) return; sessionStorage.fresh = Date.now() } catch { return }
  e.preventDefault(); location.reload()
})
catchLinks()
createRoot(document.getElementById('root')).render(<IconContext.Provider value={{ size: 24, 'aria-hidden': true }}><App /><Assistant /></IconContext.Provider>)
