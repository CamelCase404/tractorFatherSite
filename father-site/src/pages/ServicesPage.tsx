import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { useReveal } from '../lib/reveal'
import { CheckIcon } from '../components/illustrations'

const STEPS = [
  { title: 'Звонок и задача', text: 'Пять минут по телефону: что копаем, чистим или грузим, какие сроки и подъезд.' },
  { title: 'Дата и цена', text: 'Сразу фиксирую ставку и время подачи. На месте цена не меняется.' },
  { title: 'Подача машины', text: 'Два часа по городу тралом или своим ходом. На завтра — к удобному времени.' },
  { title: 'Работа и приёмка', text: 'Работаю по вашему плану, принимаете каждый этап. Оплата после приёмки смены.' },
]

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
          <Link className="service" to={`/services/${s.id}`} key={s.id}>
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

      <h2 className="section__title" style={{ marginTop: 64 }}>Как работаем</h2>
      <div className="steps" data-reveal>
        {STEPS.map((s, i) => (
          <div className="step" key={s.title}>
            <div className="step__num">{i + 1}</div>
            <div className="step__title">{s.title}</div>
            <p className="step__text">{s.text}</p>
          </div>
        ))}
      </div>

      <div className="note-box">
        Оплата: наличные или перевод для частников; для юрлиц — договор, счёт и закрывающие документы.
        Если вашей задачи нет в списке — позвоните: скорее всего, я её уже делал.
      </div>
    </main>
  )
}
