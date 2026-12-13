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
      <div className="tractor__head" data-reveal>
        <h1 className="tractor__title">
          {TRACTOR.name} — колёсный экскаватор-погрузчик, который копает, грузит и планирует одной машиной
        </h1>
        <p className="tractor__tag">{TRACTOR.tagline}</p>
      </div>

      <div className="tractor__layout">
        <div className="tractor__art-block" data-reveal-left>
          <PhotoSlot caption="Фронтальный ковш в работе — фото появится скоро" />
          <PhotoSlot caption="Обратная лопата: копка траншеи — фото появится скоро" />
        </div>

        <div data-reveal-right>
          <div className="tractor__price">
            от {formatPrice(TRACTOR.pricePerHour)} ₽ <span>/час, минимальная смена 4 часа</span>
          </div>
          <div className="tractor__desc">
            {TRACTOR.intro.map(p => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <dl className="specs">
            {TRACTOR.mainSpecs.map(s => (
              <div className="specs__row" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="features">
            {TRACTOR.equipment.map(f => (
              <li key={f}>
                <CheckIcon />
                {f}
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            <button className="btn" onClick={onRent}>
              Арендовать
            </button>
            <button className="btn btn--ghost" onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}>
              Подробнее о машине
            </button>
          </div>
          <p className="tractor__shift">Подача на объект в черте города — бесплатно, за КАД считаем по 50 ₽/км.</p>
        </div>
      </div>

      <div id="details" className="specs-grid" data-reveal>
        <div>
          <h3>Габариты и размеры</h3>
          <dl className="specs">
            {TRACTOR.dimensions.map(s => (
              <div className="specs__row" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>Модификации</h3>
          <dl className="specs">
            <div className="specs__row">
              <dt>BL71</dt>
              <dd>базовая версия</dd>
            </div>
            <div className="specs__row">
              <dt>BL71b</dt>
              <dd>аутригеры увеличенной площади</dd>
            </div>
            <div className="specs__row">
              <dt>BL71Plus</dt>
              <dd>увеличенная высота погрузки</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="tractor__sections" data-reveal-left>
        {TRACTOR.sections.map(s => (
          <section className="section-block" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
