import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/global.css'
import { initializeDatabase } from './database'

// Inicializa o banco de dados antes de renderizar o app
initializeDatabase(true).then(() => {
  console.log('✅ Aplicação pronta para uso')
  
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}).catch((error) => {
  console.error('❌ Erro ao inicializar aplicação:', error)
  // Renderiza mesmo com erro no banco de dados
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
