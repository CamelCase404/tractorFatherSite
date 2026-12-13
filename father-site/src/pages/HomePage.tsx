import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TRACTOR } from '../data/tractor'
import { services } from '../data/services'
import { faq } from '../data/faq'
import { PHONE, PHONE_HREF, HOURS } from '../data/site'
import { formatPrice } from '../lib/format'
import { useReveal } from '../lib/reveal'

const WHY_ME = [
  {
    title: 'За рулём — я лично, а не наёмный оператор',
    text: 'Наёмных операторов нет: кто обсудил с вами задачу по телефону, тот и приедет на объект и лично ответит за результат. За рулём спецтехники — лет, и за это время ни один объект не был брошен на полпути.',
  },
  {
    title: 'Трактор — личный, а не арендованный у посредников',
    text: 'Volvo BL71 куплен мной и обслуживается по регламенту, на оригинальных запчастях и маслах. Поломки я предупреждаю до того, как они случатся, поэтому ваша работа не встанет на объекте из-за чужой экономии на сервисе.',
  },
  {
    title: 'Цену фиксирую сам и она не меняется на месте',
    text: 'Ставку называю при заявке, и именно она попадает в чек или договор. Никаких доплат «за сложность» при приёмке: сколько договорились по телефону, столько и заплатите.',
  },
  {
    title: 'Подаю трактор вовремя, а не «в течение дня»',
    text: 'Приезжаю к согласованному времени. Опоздание больше чем на 30 минут означает час работы бесплатно — это условие прописано в договоре, а не обещается на словах.',
  },
  {
    title: 'Работаю без выходных и праздников',
    text: 'На связи с 7:00 до 22:00 каждый день, включая праздники. Срочные заявки — ночные аварии, снегопады, прорывы — беру в работу, как только трактор освобождается.',
  },
]

interface Props {
  onCallback: () => void
}

export default function HomePage({ onCallback }: Props) {
  useReveal()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero__top" data-reveal>
            <h1 className="hero__title">Копает, грузит, чистит — один трактор на весь объект</h1>
            <div className="hero__price">
              от {formatPrice(TRACTOR.pricePerHour)} ₽ <span>/час, с оператором и топливом</span>
            </div>
            <p className="hero__note">
              Копка траншей и котлованов, погрузка, планировка, расчистка снега, демонтаж.
              Звоните напрямую владельцу трактора — без диспетчерских наценок.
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
              <div className="hero__art-img"><img src="/photos/handShake.png" alt="Рукопожатие — знак доверия" /></div>
            </div>
            <div className="hero__why" data-reveal-right>
              <h2 className="hero__why-title">Почему выбирают именно меня</h2>
              <p className="hero__why-sub">Нажмите на пункт — внутри пояснение, почему это важно на вашем объекте</p>
              <div className="why-list">
                {WHY_ME.map((w, i) => (
                  <div className={`why-item ${openIndex === i ? 'is-open' : ''}`} key={w.title}>
                    <div className="why-trigger" onClick={() => toggle(i)}>
                      <span className="why-num">{i + 1}</span>
                      {w.title}
                      <span className="why-icon">+</span>
                    </div>
                    <div className="why-content">
                      <div className="why-content-inner">
                        <p>{w.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head section__head--center" data-reveal>
            <h2 className="section__title">Услуги</h2>
            <p className="section__sub">
              Основные направления работ. Полный список — на странице услуг.
            </p>
          </div>
          <div className="services services--preview" data-reveal>
            {services.slice(0, 3).map((s, i) => (
              <Link className={`service ${s.id === 'snow' ? 'service--popular' : ''}`} to={`/services/${s.id}`} key={s.id}>
                <div className="service__num">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="service__title">{s.title}</h3>
                <p className="service__text">{s.text}</p>
                <div className="service__price">{s.price}</div>
                <div className="service__more">Подробнее →</div>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <Link className="btn" to="/services">
              Все услуги и цены →
            </Link>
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
