import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { tractors, formatPrice } from '../data/tractors'
import TractorCard from '../components/TractorCard'
import { AdvArt, HeroArt, type AdvKey } from '../components/illustrations'

const ADVANTAGES: { kind: AdvKey; title: string; text: string }[] = [
  {
    kind: 'park',
    title: 'Собственный автопарк',
    text: '32 машины в парке, все не старше пяти лет. Знаем историю каждой и не берём чужую технику.',
  },
  {
    kind: 'service',
    title: 'Продуманный сервис',
    text: 'Свой механик и выездной ремонт: заменим машину прямо на объекте, если техника встала.',
  },
  {
    kind: 'time',
    title: 'Подадим технику вовремя',
    text: 'Подача за 2 часа по городу. Опоздали больше чем на 30 минут — час работы бесплатно.',
  },
  {
    kind: 'calendar',
    title: 'Без выходных',
    text: 'Диспетчер на связи с 7:00 до 22:00, заявки на завтра принимаем до 20:00.',
  },
]

interface Props {
  onCallback: () => void
}

export default function HomePage({ onCallback }: Props) {
  const { hash } = useLocation()
  const minPrice = Math.min(...tractors.map(t => t.pricePerHour))

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  return (
    <main>
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <h1 className="hero__title">Аренда трактора-экскаватора</h1>
            <div className="hero__price">
              от {formatPrice(minPrice)} ₽ <span>/час, с экипажем и топливом</span>
            </div>
            <p className="hero__note">
              Подадим машину на объект за 2 часа по городу. Работаем с юрлицами и частниками, без посредников.
            </p>
            <div className="hero__actions">
              <button className="btn" onClick={onCallback}>
                Заказать звонок
              </button>
              <Link className="link-arrow" to="/#catalog">
                Смотреть автопарк →
              </Link>
            </div>
          </div>
          <div className="hero__art">
            <HeroArt />
          </div>
        </div>
      </section>

      <section className="section" id="catalog">
        <div className="container">
          <h2 className="section__title">Автопарк</h2>
          <p className="section__sub">6 машин свободны сегодня. Нажмите на карточку — характеристики и порядок подачи.</p>
          <div className="catalog">
            {tractors.map(t => (
              <TractorCard key={t.id} t={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="advantages">
        <div className="container">
          <h2 className="section__title">Почему нас выбирают</h2>
          <div className="advantages">
            {ADVANTAGES.map(a => (
              <div className="adv" key={a.kind}>
                <AdvArt kind={a.kind} />
                <h3 className="adv__title">{a.title}</h3>
                <p className="adv__text">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
