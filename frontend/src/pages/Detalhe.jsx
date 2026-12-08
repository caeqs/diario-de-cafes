// pag de detalhe de 1 cafe
// td do CRUD das avaliacoes ta aqui (criar, listar, editar, excluir)
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import FormAvaliacao from '../components/FormAvaliacao.jsx'
import ListaAvaliacoes from '../components/ListaAvaliacoes.jsx'

// endereco do back da Samara (porta 3001)
const URL_BACK = 'http://localhost:3001'

function Detalhe() {
  // id do cafe q ta na url (ex: /cafe/3 -> id = 3)
  const { id } = useParams()

  // token e nome q a Samara salva no login
  const token = localStorage.getItem('token')
  const nomeUsuario = localStorage.getItem('nomeUsuario')

  const [cafe, setCafe] = useState(null)
  const [avaliacoes, setAvaliacoes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState('')

  // campos do form. deixei aqui na pag pq ai consigo preencher qnd for editar
  const [nota, setNota] = useState('')
  const [comentario, setComentario] = useState('')

  // avaliacao q ta sendo editada. se for null = modo de criar nova
  const [avaliacaoEditando, setAvaliacaoEditando] = useState(null)

  // roda qnd abre a pag (e se mudar o id)
  useEffect(() => {
    buscarCafe()
    buscarAvaliacoes()
  }, [id])

  // pega so 1 cafe na api externa
  async function buscarCafe() {
    try {
      const resposta = await fetch('https://api.sampleapis.com/coffee/hot/' + id)
      const dados = await resposta.json()

      // se o id nao existir a api manda sem nome, ai mostro erro
      if (dados.title) {
        setCafe(dados)
      } else {
        setErro('Café não encontrado.')
      }
    } catch (e) {
      console.log(e)
      setErro('Não foi possível carregar este café.')
    }
    setCarregando(false)
  }

  // READ - pega as avaliacoes desse cafe no nosso back
  async function buscarAvaliacoes() {
    try {
      const resposta = await fetch(URL_BACK + '/reviews/cafe/' + id, {
        headers: { 'Authorization': token }
      })
      if (resposta.ok) {
        const dados = await resposta.json()
        setAvaliacoes(dados)
      }
    } catch (e) {
      console.log('erro ao buscar avaliacoes', e)
    }
  }

  // CREATE e UPDATE - roda qnd envia o form
  async function salvarAvaliacao() {
    setMensagem('')
    try {
      let resposta

      if (avaliacaoEditando) {
        // ta editando -> PUT
        resposta = await fetch(URL_BACK + '/reviews/' + avaliacaoEditando.id, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Authorization': token },
          body: JSON.stringify({ nota: Number(nota), comentario: comentario })
        })
      } else {
        // nova -> POST
        // mando o nomeUsuario junto pra Samara so salvar direto na tabela (sem precisar de include)
        resposta = await fetch(URL_BACK + '/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': token },
          body: JSON.stringify({
            coffeeId: Number(id),
            nota: Number(nota),
            comentario: comentario,
            nomeUsuario: nomeUsuario
          })
        })
      }

      if (resposta.ok) {
        if (avaliacaoEditando) {
          setMensagem('Avaliação atualizada!')
        } else {
          setMensagem('Avaliação cadastrada!')
        }
        // deu certo, limpo o form e saio da edicao
        setNota('')
        setComentario('')
        setAvaliacaoEditando(null)
        // busco dnv pra lista atualizar sem recarregar a pag
        buscarAvaliacoes()
      } else {
        setMensagem('Erro ao salvar a avaliação.')
      }
    } catch (e) {
      console.log(e)
      setMensagem('Não foi possível conectar com o servidor.')
    }
  }

  // DELETE
  async function excluirAvaliacao(avaliacao) {
    // pergunta antes de apagar
    const confirmou = window.confirm('Tem certeza que deseja excluir sua avaliação?')
    if (!confirmou) {
      return
    }

    try {
      const resposta = await fetch(URL_BACK + '/reviews/' + avaliacao.id, {
        method: 'DELETE',
        headers: { 'Authorization': token }
      })
      if (resposta.ok) {
        setMensagem('Avaliação excluída!')
        buscarAvaliacoes()
      } else {
        setMensagem('Erro ao excluir a avaliação.')
      }
    } catch (e) {
      console.log(e)
      setMensagem('Não foi possível conectar com o servidor.')
    }
  }

  // clicou em editar: joga os dados da avaliacao no form
  function comecarEdicao(avaliacao) {
    setAvaliacaoEditando(avaliacao)
    setNota(String(avaliacao.nota)) // o select usa texto, por isso o String
    setComentario(avaliacao.comentario)
    setMensagem('')
    window.scrollTo(0, 0) // sobe a tela ate o form
  }

  // cancelou a edicao: limpa td
  function cancelarEdicao() {
    setAvaliacaoEditando(null)
    setNota('')
    setComentario('')
  }

  // media das notas
  let media = 0
  if (avaliacoes.length > 0) {
    let soma = 0
    for (let i = 0; i < avaliacoes.length; i++) {
      soma = soma + avaliacoes[i].nota
    }
    media = soma / avaliacoes.length
  }

  if (carregando) {
    return <p>Carregando café...</p>
  }
  if (erro) {
    return (
      <div>
        <p className="mensagem-erro">{erro}</p>
        <Link to="/" className="botao">Voltar</Link>
      </div>
    )
  }

  return (
    <div>
      <Link to="/" className="link-voltar">← Voltar para os cafés</Link>

      {/* infos do cafe */}
      <div className="card detalhe-cafe">
        <img src={cafe.image} alt={cafe.title} />

        <div>
          <h1>{cafe.title}</h1>
          <p>{cafe.description}</p>

          <h3>Ingredientes</h3>
          <ul>
            {cafe.ingredients.map((ingrediente, index) => (
              <li key={index}>{ingrediente}</li>
            ))}
          </ul>

          {/* toFixed(1) deixa so 1 casa depois da virgula */}
          <p className="media">
            ⭐ Média: {media.toFixed(1)} ({avaliacoes.length} avaliações)
          </p>
        </div>
      </div>

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}

      <FormAvaliacao
        nota={nota}
        setNota={setNota}
        comentario={comentario}
        setComentario={setComentario}
        avaliacaoEditando={avaliacaoEditando}
        aoSalvar={salvarAvaliacao}
        aoCancelar={cancelarEdicao}
      />

      <ListaAvaliacoes
        avaliacoes={avaliacoes}
        aoEditar={comecarEdicao}
        aoExcluir={excluirAvaliacao}
      />
    </div>
  )
}

export default Detalhe
