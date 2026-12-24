import { createRoot } from 'react-dom/client'
import '@fontsource/lora/latin-500.css'
import '@fontsource/lora/latin-500-italic.css'
import '@fontsource/caveat/latin-600.css'
import './styles.css'
import './mobile.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<App />)
