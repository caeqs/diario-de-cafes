// topo do site, aparece em td pagina
import { Link, useNavigate } from 'react-router-dom'

function Topo() {
  const navigate = useNavigate()
  // pegando o token (- samara)
  const token = localStorage.getItem('token')

  // nome q a Samara salva no localStorage qnd faz login
  const nomeUsuario = localStorage.getItem('nomeUsuario')

  // botao sair: apaga os dados do login e volta pro login
  function sair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuarioId')
    localStorage.removeItem('nomeUsuario')
    navigate('/login')
  }

  return (
    <header className="topo">
      <Link to="/" className="logo">☕ Diário de Cafés</Link>
      {/* botao so aparece se user estiver logado (-samara ) */}
      {token && (
      <div className="topo-direita">
        {/* so mostra o nome se tiver alguem logado */}
        {nomeUsuario && <span>Olá, {nomeUsuario}!</span>}
        <button className="botao botao-claro" onClick={sair}>Sair</button>
      </div>
      )}
    </header>
  )
}

export default Topo
