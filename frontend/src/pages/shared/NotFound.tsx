import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-animation">
          <span className="emoji">🍽️</span>
        </div>
        <h1>404</h1>
        <h2>Página Não Encontrada</h2>
        <p>Ops! Parece que esta página não existe ou foi movida.</p>
        <Link to="/">
          <Button size="lg">Voltar ao Início</Button>
        </Link>
      </div>
    </div>
  )
}
