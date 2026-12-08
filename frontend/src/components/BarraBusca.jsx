// campo de busca do feed
// busca e setBusca vem da pag Cafes
function BarraBusca({ busca, setBusca }) {

  // a busca ja filtra enquanto digita (pelo onChange)
  // o botao eh so pra qm aperta enter ou clica, ai so impede o form de recarregar a pag
  function enviarBusca(evento) {
    evento.preventDefault()
  }

  return (
    <form className="barra-busca" onSubmit={enviarBusca}>
      <input
        type="text"
        placeholder="Buscar café pelo nome..."
        value={busca}
        onChange={(evento) => setBusca(evento.target.value)}
      />
      <button type="submit" className="botao">Buscar</button>
    </form>
  )
}

export default BarraBusca
