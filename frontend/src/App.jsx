// rotas do site
// Samara: aqui vc coloca as rotas /login e /cadastro
// e a rota privada em volta das minhas duas paginas (/ e /cafe/:id)

import { Routes, Route, Navigate } from 'react-router-dom'
import Topo from './components/Topo.jsx'
import Cafes from './pages/Cafes.jsx'
import Detalhe from './pages/Detalhe.jsx'
import LoginForm from './components/loginForm/LoginForm.tsx'
import CreateForm from './components/createForm/CreateForm.tsx'
import { Toaster } from 'sonner'


function RotaPrivada({ children }) {
  const token = localStorage.getItem('token')
  console.log('RotaPrivada rodou! Token:', token)
  return token ? children : <Navigate to="/login" replace />
}

function App() {
  return (
    <div>
      <Toaster richColors position="top-right" />
      <Topo />

      <main className="container">
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          {/* envolvendo cafes e detalhes com rota privada */}
          <Route path="/cadastro" element={<CreateForm />} />
          {/* pag inicial = feed dos cafes */}
          <Route path="/" element={<RotaPrivada><Cafes /></RotaPrivada>} />

          {/* detalhe, o :id muda conforme o cafe q clicou */}
          <Route path="/cafe/:id" element={<RotaPrivada><Detalhe /></RotaPrivada>} />
        </Routes>
      </main>
    </div>
  )
}

export default App
