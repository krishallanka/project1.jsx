import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import RegestrationForm from './Registration-form.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RegestrationForm/>
  </StrictMode>,
)
