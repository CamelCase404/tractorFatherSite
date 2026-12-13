import { Link } from 'react-router-dom'
import { TRACTOR } from '../data/tractor'
import { services } from '../data/services'
import { faq } from '../data/faq'
import { PHONE, PHONE_HREF, HOURS } from '../data/site'
import { formatPrice } from '../lib/format'
import { useReveal } from '../lib/reveal'
import ModelViewer from '../components/ModelViewer'

const WHY_FATHER = [
  {
    title: 'За рулём — сам отец, а не наёмный оператор',
    text: 'Наёмных операторов нет: кто обсудил с вами задачу по телефону, тот и приедет на объект и лично ответит за результат. За — лет за рулём спецтехники ни один объект не брошен на полпути.',
  },
  {
    title: 'Машина — личная, а не арендованная у посредников',
    text: 'Volvo BL71 куплена в семью и обслуживается по регламенту, на оригинальных запчастях и маслах. Поломки предупреждаются до того, как случатся, поэтому ваша работа не встанет на объекте.',
  },
  {
    title: 'Цена фиксируется на звонке и не меняется на месте',
    text: 'Ставка называется при заявке и попадает в чек или договор именно такой. Никаких доплат «за сложность» при приёмке: сколько договорились, столько и заплатите.',
  },
  {
    title: 'Подача вовремя, а не «в течение дня»',
    text: 'Машина приезжает к согласованному времени. Опоздание больше чем на 30 минут означает час работы бесплатно — это условие прописано в договоре, а не обещается на словах.',
  },
  {
    title: 'Работает без выходных и праздников',
    text: 'На связи с 7:00 до 22:00 каждый день. Срочные заявки, включая ночные аварии и снегопады, берутся в работу, как только машина освобождается.',
  },
]

interface Props {
  onCallback: () => void
}

export default function HomePage({ onCallback }: Props) {
  useReveal()

  return (
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero__top" data-reveal>
            <h1 className="hero__title">Аренда экскаватора-погрузчика Volvo BL71</h1>
            <div className="hero__price">
              от {formatPrice(TRACTOR.pricePerHour)} ₽ <span>/час, с оператором и топливом</span>
            </div>
            <p className="hero__note">
              Копка траншей и котлованов, погрузка, планировка, расчистка снега, демонтаж.
              Звоните напрямую владельцу машины — без диспетчерских наценок.
            </p>
            <div className="hero__actions">
              <button className="btn" onClick={onCallback}>
                Заказать звонок
              </button>
              <Link className="link-arrow" to="/services">
                Все услуги и цены →
              </Link>
            </div>
          </div>

          <div className="hero__cols">
            <div className="hero__model" data-reveal-left>
              <ModelViewer />
            </div>
            <div className="hero__why" data-reveal-right>
              <h2 className="hero__why-title">Почему выбирают именно отца</h2>
              <p className="hero__why-sub">Раскройте пункт — внутри пояснение, почему это важно на вашем объекте</p>
              <div className="why-list">
                {WHY_FATHER.map((w, i) => (
                  <details key={w.title}>
                    <summary>
                      <span className="why-num">{i + 1}</span>
                      {w.title}
                    </summary>
                    <p>{w.text}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head section__head--center" data-reveal>
            <h2 className="section__title">Частые вопросы</h2>
            <p className="section__sub">Слева — вопрос, справа — короткий ответ без воды</p>
          </div>
          <div className="faq-wrap">
            <div className="faq" data-reveal>
              {faq.map(f => (
                <div className="faq-row" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head section__head--center" data-reveal>
            <h2 className="section__title">Что делаю машиной</h2>
            <p className="section__sub">
              Шесть направлений работ одной машиной. Состав и подробности по каждому — на странице услуг.
            </p>
          </div>
          <div className="services" data-reveal>
            {services.map((s, i) => (
              <article className="service" key={s.id}>
                <div className="service__num">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="service__title">{s.title}</h3>
                <p className="service__text">{s.text}</p>
                <div className="service__price">{s.price}</div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 30, textAlign: 'center' }}>
            <Link className="link-arrow" to="/services">
              Подробнее по каждой услуге →
            </Link>
          </p>
        </div>
      </section>

      <section className="cta-dark">
        <div className="container" data-reveal>
          <h2>Обсудим вашу задачу?</h2>
          <p>Позвоните или оставьте заявку — перезвоню в течение 15 минут, {HOURS}.</p>
          <div className="cta-dark__actions">
            <a className="cta-dark__phone" href={PHONE_HREF}>{PHONE}</a>
            <button className="btn" onClick={onCallback}>
              Оставить заявку
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
