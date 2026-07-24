import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Elimina el margen por defecto del navegador para que el degradado ocupe toda la pantalla
document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.style.backgroundColor = '#051923'; // Color base de fondo

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
