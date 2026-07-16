import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './hero.css'
import './header.css'
import './about.css'
import './skills.css'
import './projects.css'
import './contatti.css'
import './footer.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
