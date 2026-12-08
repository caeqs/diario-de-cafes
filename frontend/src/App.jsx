// rotas do site
// Samara: aqui vc coloca as rotas /login e /cadastro
// e a rota privada em volta das minhas duas paginas (/ e /cafe/:id)
import { Routes, Route } from 'react-router-dom'
import Topo from './components/Topo.jsx'
import Cafes from './pages/Cafes.jsx'
import Detalhe from './pages/Detalhe.jsx'

function App() {
  return (
    <div>
      <Topo />

      <main className="container">
        <Routes>
          {/* pag inicial = feed dos cafes */}
          <Route path="/" element={<Cafes />} />

          {/* detalhe, o :id muda conforme o cafe q clicou */}
          <Route path="/cafe/:id" element={<Detalhe />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
