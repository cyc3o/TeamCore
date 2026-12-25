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

catchLinks()
createRoot(document.getElementById('root')).render(<IconContext.Provider value={{ size: 24, 'aria-hidden': true }}><App /><Assistant /></IconContext.Provider>)
