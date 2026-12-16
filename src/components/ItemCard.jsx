import { Link } from 'react-router-dom'
import LogicGateIcon from './LogicGateIcon.jsx'

function ItemCard({ item }) {
  return (
    <article className="gate-card">
      <div className="gate-card__body">
        <div className="gate-card__art">
          <LogicGateIcon kind={item.kind} label={item.name} />
        </div>
        <span className={`gate-family-badge gate-family-badge--${item.category.toLowerCase()}`}>
          {item.category}
        </span>
        <h2>{item.name}</h2>
        <p>{item.description}</p>
      </div>
      <Link className="gate-details-button" to={`/items/${item.id}`}>
        See details
      </Link>
    </article>
  )
}

export default ItemCard
