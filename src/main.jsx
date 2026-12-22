import { createRoot } from 'react-dom/client'
import '@fontsource-variable/syne'
import '@fontsource-variable/inter'
import '@fontsource/montserrat/600.css'
import './styles.css'
import Home from './Home.jsx'

createRoot(document.getElementById('root')).render(<Home />)
