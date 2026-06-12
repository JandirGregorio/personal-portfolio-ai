import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/tokens.css'
import './styles/global.css'

// A small note for anyone who opens the console.
// eslint-disable-next-line no-console
console.log(
  '%cThanks for reading the source. — Jandir',
  'color:#2563EB;font-weight:600;font-size:13px;',
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
