import { Link } from 'react-router-dom'
import { formatPrice, type Tractor } from '../data/tractors'
import { TractorArt } from './illustrations'

export default function TractorCard({ t }: { t: Tractor }) {
  return (
    <Link className="card" to={`/tractor/${t.id}`}>
      <div className="card__art">
        <TractorArt variant={t.art} />
      </div>
      <div className="card__body">
        <h3 className="card__name">{t.name}</h3>
        <p className="card__tag">{t.tagline}</p>
        <div className="card__foot">
          <span className="card__price">
            от {formatPrice(t.pricePerHour)} ₽<span>/час</span>
          </span>
          <span className="card__more">Подробнее →</span>
        </div>
      </div>
    </Link>
  )
}
