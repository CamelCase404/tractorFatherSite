import { Link } from 'react-router-dom'
import { useReveal } from '../lib/reveal'

const ICON_PHONE = (
  <svg className="how__step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </svg>
)
const ICON_PRICE = (
  <svg className="how__step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 12l-8 8-9-9V4h7l10 8z" />
    <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
)
const ICON_TRUCK = (
  <svg className="how__step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 5h13v11H1z" />
    <path d="M14 9h4l3 3v4h-7z" />
    <circle cx="6" cy="18" r="1.8" />
    <circle cx="17" cy="18" r="1.8" />
  </svg>
)
const ICON_CHECK = (
  <svg className="how__step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l2.5 2.5L16 9" />
  </svg>
)

const STEPS = [
  { icon: ICON_PHONE, title: 'Звонок и задача', text: 'Пять минут по телефону: что копаем, чистим или грузим, какие сроки и подъезд. Если нужно — пришлите фото объекта в мессенджер.' },
  { icon: ICON_PRICE, title: 'Дата и цена', text: 'Сразу фиксирую ставку и время подачи. На месте цена не меняется — сколько договорились, столько и заплатите.' },
  { icon: ICON_TRUCK, title: 'Подача трактора', text: 'Два часа по городу тралом или своим ходом. На завтра — к удобному вам времени. За МКАД — по 50 ₽/км.' },
  { icon: ICON_CHECK, title: 'Работа и приёмка', text: 'Работаю по вашему плану, принимаете каждый этап. Оплата после приёмки смены — наличными, переводом или по счёту.' },
]

const DETAILS = [
  { title: 'Оплата', text: 'Для частников — наличные или перевод на карту. Для юрлиц — заключаем договор, выставляю счёт, после работы отдаю акт и закрывающие документы. Работаю с НДС и без.' },
  { title: 'Минимальный заказ', text: 'Минимальная смена — 4 часа. Если работа заняла меньше, всё равно считаю 4 часа: трактору нужно время на дорогу и подготовку.' },
  { title: 'Что входит в цену часа', text: 'Оператор, топливо, подача по городу, базовая навеска под задачу. Гидромолот, специальные ковши и выезд за МКАД считаются отдельно — назову точную сумму по телефону.' },
  { title: 'Если трактор сломалась', text: 'Простой не оплачивается — считаю только фактически отработанные часы. Если ремонт дольше двух часов, привозим замену или переносим смену вне очереди, в удобное вам время.' },
]

export default function HowPage() {
  useReveal()

  return (
    <main className="container how">
      <div className="how__hero" data-reveal>
        <h1 className="section__title">Как работаю</h1>
        <p className="section__sub" style={{ margin: '12px auto 0' }}>
          Четыре шага от звонка до сдачи объекта. Без посредников, без скрытых доплат,
          без «подъеду в течение дня».
        </p>
      </div>

      <div className="how__steps">
        {STEPS.map((s) => (
          <div className="how__step" key={s.title} data-reveal>
            {s.icon}
            <div className="how__step-title">{s.title}</div>
            <p className="how__step-text">{s.text}</p>
          </div>
        ))}
      </div>

      <h2 className="section__title" style={{ textAlign: 'center', marginBottom: 40 }} data-reveal>
        Важные детали
      </h2>
      <div className="how__details">
        {DETAILS.map((d) => (
          <div className="how__detail" key={d.title} data-reveal>
            <h3>{d.title}</h3>
            <p>{d.text}</p>
          </div>
        ))}
      </div>

      <div className="note-box" data-reveal>
        Если вашей задачи нет в списке услуг — позвоните: скорее всего, я её уже делал.
        Назову цену и сроки по телефону за пять минут.
      </div>

      <div style={{ marginTop: 56, textAlign: 'center' }} data-reveal>
        <Link className="btn" to="/services">
          Посмотреть услуги и цены →
        </Link>
      </div>
    </main>
  )
}
