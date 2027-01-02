import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { guardAccess } from './lib/paid'

guardAccess()

// Installed on a phone: ask the system not to clear the saved progress
if (matchMedia('(display-mode: standalone)').matches) void navigator.storage?.persist?.()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
