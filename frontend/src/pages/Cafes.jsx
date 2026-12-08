// pag do feed c/ todos os cafes
import { useState, useEffect } from 'react'
import CardCafe from '../components/CardCafe.jsx'
import BarraBusca from '../components/BarraBusca.jsx'

function Cafes() {
  const [cafes, setCafes] = useState([]) // lista q vem da api
  const [busca, setBusca] = useState('') // oq foi digitado na busca
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  // useEffect c/ [] no final = roda so 1 vez qnd abre a pag
  useEffect(() => {
    buscarCafes()
  }, [])

  // pega os cafes na api externa
  async function buscarCafes() {
    try {
      const resposta = await fetch('https://api.sampleapis.com/coffee/hot')
      const dados = await resposta.json()

      // tem uns itens q vem sem nome na api, tiro eles
      const cafesValidos = dados.filter((cafe) => cafe.title)

      setCafes(cafesValidos)
    } catch (e) {
      console.log(e)
      setErro('Não foi possível carregar os cafés. Tente de novo mais tarde.')
    }
    setCarregando(false)
  }

  // filtra pelo nome. toLowerCase pra nao ligar p/ maiuscula e minuscula
  const cafesFiltrados = cafes.filter((cafe) =>
    cafe.title.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div>
      <h1>Cafés quentes</h1>
      <p className="subtitulo">Escolha um café para ver os ingredientes e avaliar.</p>

      <BarraBusca busca={busca} setBusca={setBusca} />

      {carregando && <p>Carregando cafés...</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}

      {/* terminou de carregar e a busca nao achou nd */}
      {!carregando && !erro && cafesFiltrados.length === 0 && (
        <p>Nenhum café encontrado.</p>
      )}

      {/* map cria 1 card pra cada cafe */}
      <div className="grade-cafes">
        {cafesFiltrados.map((cafe) => (
          <CardCafe key={cafe.id} cafe={cafe} />
        ))}
      </div>
    </div>
  )
}

export default Cafes
