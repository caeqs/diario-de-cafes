import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css' // meu css geral

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter eh o q deixa trocar de pagina sem recarregar */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
