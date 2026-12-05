import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/intro.css'
import './styles/nav.css'
import './styles/home.css'
import './styles/case.css'
import './styles/pages.css'
import './styles/footer.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
