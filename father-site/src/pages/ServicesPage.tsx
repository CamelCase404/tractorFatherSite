import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { useReveal } from '../lib/reveal'
import { CheckIcon } from '../components/illustrations'

export default function ServicesPage() {
  useReveal()

  return (
    <main className="container tractor">
      <div className="page-head" data-reveal>
        <h1 className="section__title">Услуги и цены</h1>
        <p className="section__sub">
          Всё, что делаю на Volvo BL71. Нажмите на карточку — полный состав работ по услуге.
          Цена часа включает оператора и топливо.
        </p>
      </div>

      <div className="services services--big" data-reveal>
        {services.map((s, i) => (
          <Link className={`service ${s.id === 'snow' ? 'service--popular' : ''}`} to={`/services/${s.id}`} key={s.id}>
            <div className="service__num">{String(i + 1).padStart(2, '0')}</div>
            <h3 className="service__title">{s.title}</h3>
            <p className="service__text">{s.text}</p>
            <ul className="service__includes">
              {s.includes.map(inc => (
                <li key={inc}>
                  <CheckIcon />
                  {inc}
                </li>
              ))}
            </ul>
            <div className="service__price">{s.price}</div>
            <div className="service__more">Подробнее →</div>
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 48, textAlign: 'center' }}>
        <Link className="btn" to="/how">
          Как работаю →
        </Link>
      </div>
    </main>
  )
}
