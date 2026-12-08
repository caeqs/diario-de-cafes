// form de criar/editar avaliacao
// os valores (nota e comentario) ficam na pag Detalhe, aqui so mostro os campos e valido
import { useState } from 'react'

function FormAvaliacao({ nota, setNota, comentario, setComentario, avaliacaoEditando, aoSalvar, aoCancelar }) {
  const [erro, setErro] = useState('')

  function enviarFormulario(evento) {
    evento.preventDefault() // nao deixa recarregar

    // validacoes
    if (nota === '' || comentario.trim() === '') {
      setErro('Preencha a nota e o comentário.')
      return
    }
    if (comentario.trim().length < 5) {
      setErro('O comentário precisa ter pelo menos 5 letras.')
      return
    }

    // passou em td, limpa o erro e salva
    setErro('')
    aoSalvar()
  }

  // textos mudam se tiver editando ou criando
  let titulo = 'Avaliar este café'
  let textoBotao = 'Enviar avaliação'
  if (avaliacaoEditando) {
    titulo = 'Editar avaliação'
    textoBotao = 'Salvar alteração'
  }

  return (
    <form className="card formulario" onSubmit={enviarFormulario}>
      <h2>{titulo}</h2>

      <div className="form-grupo">
        <label>Nota</label>
        <select value={nota} onChange={(e) => setNota(e.target.value)}>
          <option value="">Escolha uma nota</option>
          <option value="1">1 ⭐</option>
          <option value="2">2 ⭐⭐</option>
          <option value="3">3 ⭐⭐⭐</option>
          <option value="4">4 ⭐⭐⭐⭐</option>
          <option value="5">5 ⭐⭐⭐⭐⭐</option>
        </select>
      </div>

      <div className="form-grupo">
        <label>Comentário</label>
        <textarea
          rows="4"
          placeholder="O que você achou desse café?"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
        />
      </div>

      {erro && <p className="mensagem-erro">{erro}</p>}

      <div className="botoes">
        <button type="submit" className="botao">
          {textoBotao}
        </button>

        {/* cancelar so aparece editando */}
        {avaliacaoEditando && (
          <button type="button" className="botao botao-claro" onClick={aoCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default FormAvaliacao
