// 1 avaliacao sozinha c/ os botoes de editar e excluir
function ItemAvaliacao({ avaliacao, aoEditar, aoExcluir }) {

  // id de quem ta logado (Samara salva no login)
  const usuarioId = localStorage.getItem('usuarioId')

  // ve se a avaliacao eh minha
  // usei == (2 iguais) pq o localStorage guarda como texto e o userId vem como numero
  // com == o js compara so o valor, ai "2" == 2 da true
  const ehMinha = avaliacao.userId == usuarioId

  // data no formato br (dd/mm/aaaa)
  const data = new Date(avaliacao.createdAt).toLocaleDateString('pt-BR')

  // nota em estrelinha, ex: 3 -> ⭐⭐⭐
  let estrelas = ''
  for (let i = 0; i < avaliacao.nota; i++) {
    estrelas = estrelas + '⭐'
  }

  return (
    <div className="card avaliacao">
      <div className="avaliacao-topo">
        <strong>{avaliacao.nomeUsuario}</strong>
        <span className="data">{data}</span>
      </div>

      <p>{estrelas} ({avaliacao.nota}/5)</p>
      <p>{avaliacao.comentario}</p>

      {/* botoes so aparecem se for minha */}
      {ehMinha && (
        <div className="botoes">
          <button className="botao botao-claro" onClick={() => aoEditar(avaliacao)}>
            Editar
          </button>
          <button className="botao botao-perigo" onClick={() => aoExcluir(avaliacao)}>
            Excluir
          </button>
        </div>
      )}
    </div>
  )
}

export default ItemAvaliacao
