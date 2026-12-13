import { TRACTOR } from '../data/tractor'
import { formatPrice } from '../lib/format'
import { useReveal } from '../lib/reveal'
import PhotoSlot from '../components/PhotoSlot'
import { CheckIcon } from '../components/illustrations'

interface Props {
  onRent: () => void
}

export default function TractorPage({ onRent }: Props) {
  useReveal()

  return (
    <main className="container tractor">
      <div className="tractor__hero-center" data-reveal>
        <h1 className="tractor__hero-title">{TRACTOR.name}</h1>
        <p className="tractor__hero-tag">{TRACTOR.tagline}</p>
        <div className="tractor__hero-price">
          от {formatPrice(TRACTOR.pricePerHour)} ₽ <span>/час, с оператором и топливом</span>
        </div>
        <div style={{ marginTop: 32 }}>
          <button className="btn" onClick={onRent}>
            Арендовать трактор
          </button>
        </div>
      </div>

      <div className="tractor__photos" data-reveal>
        <PhotoSlot src="/photos/tractor2.jpg" caption="Volvo BL71 на объекте" />
        <PhotoSlot src="/photos/tractor3.jpg" caption="Фронтальный ковш в работе" />
        <PhotoSlot src="/photos/tractor4.jpg" caption="Обратная лопата: копка траншеи" />
        <PhotoSlot src="/photos/tractor5.jpg" caption="Работа зимой" />
      </div>

      <div className="specs-grid" data-reveal>
        <div>
          <h3>Основные характеристики</h3>
          <dl className="specs">
            {TRACTOR.mainSpecs.map(s => (
              <div className="specs__row" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>Габариты и размеры</h3>
          <dl className="specs">
            {TRACTOR.dimensions.map(s => (
              <div className="specs__row" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
            <div className="specs__row">
              <dt>Модификации</dt>
              <dd>BL71, BL71b, BL71Plus</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="equipment-block" data-reveal>
        <h2 className="section__title">Навесное оборудование</h2>
        <p className="section__sub">Быстросъём — смена навески за минуты, без перерыва смены.</p>
        <dl className="specs">
          {TRACTOR.equipment.map(f => (
            <div className="specs__row" key={f}>
              <dt>
                <CheckIcon />
                {f}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="tractor__cta" data-reveal>
        <div className="tractor__cta-text">
          <h3>Нужен Volvo BL71 на вашем объекте?</h3>
          <p>Позвоните или оставьте заявку — перезвоню в течение 15 минут, уточню задачу и назову точную цену.</p>
        </div>
        <button className="btn" onClick={onRent}>
          Оставить заявку
        </button>
      </div>
    </main>
  )
}
