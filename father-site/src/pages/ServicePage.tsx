import { Link, useParams } from 'react-router-dom'
import { services } from '../data/services'
import { useReveal } from '../lib/reveal'
import { CheckIcon } from '../components/illustrations'
import PhotoSlot from '../components/PhotoSlot'

interface Props {
  onCallback: () => void
}

export default function ServicePage({ onCallback }: Props) {
  useReveal()
  const { id } = useParams()
  const service = services.find(s => s.id === id)

  if (!service) {
    return (
      <main className="container service-page">
        <Link className="link-arrow service-page__back" to="/services">
          ← Все услуги
        </Link>
        <h1 className="service-page__title">Такой услуги нет в списке</h1>
        <p className="service-page__text">Позвоните — уточню, могу ли взять вашу задачу. Возможно, это одна из услуг под другим названием.</p>
      </main>
    )
  }

  const others = services.filter(s => s.id !== service.id)

  return (
    <main className="container service-page">
      <div className="service-page__content" key={id}>
        <Link className="link-arrow service-page__back" to="/services">
          ← Все услуги и цены
        </Link>

        <div className="service-page__layout">
          <div>
            <h1 className="service-page__title">{service.title}</h1>
            <p className="service-page__text">{service.text}</p>
            <div className="service-page__price">{service.price}</div>

            <ul className="service-page__includes">
              {service.includes.map(inc => (
                <li key={inc}>
                  <CheckIcon />
                  {inc}
                </li>
              ))}
            </ul>

            <p className="tractor__shift">
              В цену часа включены оператор и топливо. Точную стоимость по вашей задаче назову по
              телефону — обычно достаточно пары минут и фото объекта.
            </p>
          </div>

          <aside className="service-page__aside">
            <PhotoSlot src={service.image} caption={service.title} />
            <h3 style={{ marginTop: 20 }}>Заказать эту услугу</h3>
            <p className="modal__sub">
              Оставьте контакты — перезвоню в течение 15 минут, уточню задачу и назову точную цену.
            </p>
            <button className="btn" onClick={onCallback}>
              Оставить заявку
            </button>
          </aside>
        </div>

        <section className="service-page__other">
          <h2 className="section__title" style={{ fontSize: 26 }}>Другие услуги</h2>
          <div className="service-page__other-grid">
            {others.map(s => (
              <Link className="other-link" to={`/services/${s.id}`} key={s.id}>
                {s.title}
                <span>{s.price}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
