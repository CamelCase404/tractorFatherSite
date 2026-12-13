import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { tractors, formatPrice } from '../data/tractors'
import { CheckIcon, TractorArt } from '../components/illustrations'

interface Props {
  onRent: (id: string) => void
}

export default function TractorPage({ onRent }: Props) {
  const { id } = useParams()
  const t = tractors.find(x => x.id === id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!t) {
    return (
      <main className="container tractor">
        <Link className="back-link" to="/">← Вернуться в каталог</Link>
        <p className="tractor__notfound">Такой машины в каталоге нет. Посмотрите другие модели — почти все свободны уже сегодня.</p>
      </main>
    )
  }

  return (
    <main className="container tractor">
      <Link className="back-link" to="/">← Вернуться в каталог</Link>
      <div className="tractor__layout">
        <div className="tractor__art">
          <TractorArt variant={t.art} />
        </div>
        <div>
          <h1 className="tractor__title">{t.name}</h1>
          <p className="tractor__tag">{t.tagline}</p>
          <div className="tractor__price">
            от {formatPrice(t.pricePerHour)} ₽ <span>/час, минимальная смена 4 часа</span>
          </div>
          <p className="tractor__desc">{t.description}</p>

          <dl className="specs">
            {t.specs.map(s => (
              <div className="specs__row" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="features">
            {t.features.map(f => (
              <li key={f}>
                <CheckIcon />
                {f}
              </li>
            ))}
          </ul>

          <button className="btn" onClick={() => onRent(t.id)}>
            Арендовать
          </button>
          <p className="tractor__shift">Подача на объект в черте города — бесплатно, за КАД считаем по 50 ₽/км.</p>
        </div>
      </div>
    </main>
  )
}
