// lista das avaliacoes de 1 cafe + busca dentro delas
import { useState } from 'react'
import ItemAvaliacao from './ItemAvaliacao.jsx'

function ListaAvaliacoes({ avaliacoes, aoEditar, aoExcluir }) {
  const [busca, setBusca] = useState('')

  // filtra as avaliacoes pelo texto do comentario
  const avaliacoesFiltradas = avaliacoes.filter((avaliacao) =>
    avaliacao.comentario.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div className="lista-avaliacoes">
      <h2>Avaliações</h2>

      {/* se ainda nao tem nenhuma */}
      {avaliacoes.length === 0 && <p>Seja o primeiro a avaliar este café!</p>}

      {/* campo de busca so aparece se tiver avaliacao */}
      {avaliacoes.length > 0 && (
        <div className="barra-busca">
          <input
            type="text"
            placeholder="Buscar nas avaliações..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      )}

      {avaliacoes.length > 0 && avaliacoesFiltradas.length === 0 && (
        <p>Nenhuma avaliação encontrada.</p>
      )}

      {avaliacoesFiltradas.map((avaliacao) => (
        <ItemAvaliacao
          key={avaliacao.id}
          avaliacao={avaliacao}
          aoEditar={aoEditar}
          aoExcluir={aoExcluir}
        />
      ))}
    </div>
  )
}

export default ListaAvaliacoes
