// card de 1 cafe no feed
import { Link } from 'react-router-dom'

function CardCafe({ cafe }) {

  // descricao eh mto grande, corto pra mostrar so o comeco no card
  let descricaoCurta = cafe.description
  if (descricaoCurta.length > 100) {
    descricaoCurta = descricaoCurta.substring(0, 100) + '...'
  }

  return (
    // o card td eh um link pro detalhe
    <Link to={'/cafe/' + cafe.id} className="card card-cafe">
      <img src={cafe.image} alt={cafe.title} />
      <h3>{cafe.title}</h3>
      <p>{descricaoCurta}</p>
    </Link>
  )
}

export default CardCafe
