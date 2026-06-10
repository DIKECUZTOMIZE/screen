import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppRounter from './router/AppRounter.jsx'

createRoot(document.getElementById('root')).render(
  <AppRounter/>
)
