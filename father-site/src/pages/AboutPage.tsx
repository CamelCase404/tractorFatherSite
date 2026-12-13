import { useReveal } from '../lib/reveal'
import PhotoSlot from '../components/PhotoSlot'
import { CheckIcon } from '../components/illustrations'
import { OWNER_NAME } from '../data/site'

interface Props {
  onCallback: () => void
}

const PRINCIPLES = [
  'Приезжаю в согласованное время, а не «подъеду в течение дня».',
  'Цена, названная по телефону, не меняется на объекте.',
  'Убираю за собой: объект сдаю в том виде, в каком договаривались.',
  'Не берусь за работу, в которой не уверен — подскажу, к кому обратиться.',
]

export default function AboutPage({ onCallback }: Props) {
  useReveal()

  return (
    <main className="container about">
      <div className="page-head" data-reveal>
        <h2 className="section__title">Обо мне</h2>
        <p className="section__sub">
          {OWNER_NAME} — владелец экскаватора-погрузчика Volvo BL71 и единственный оператор.
          Без посредников и диспетчерских.
        </p>
      </div>

      <div className="about__layout">
        <div className="about__text-col" data-reveal-left>
          <div className="about__text">
            <p>
              Я сам работаю на своей машине: тот, кто отвечает вам по телефону, приедет на объект
              и сядет в кабину. За рулём спецтехники — <b>— лет</b>, Volvo BL71 купил в <b>20— году</b>,
              и с тех пор это моя основная машина.
            </p>
            <p>
              За это время сделал <b>— объектов</b>: от траншей под воду и электрику до зимнего
              содержания парковок. Половину заказов приносят постоянные клиенты и их соседи.
            </p>
            <p>
              Машина обслуживается по регламенту и на оригинальных запчастях: мне дешевле
              предупредить поломку, чем стоять на вашем объекте и терять ваш день.
            </p>
          </div>

          <div className="stats">
            <div className="stat">
              <div className="stat__value">—</div>
              <div className="stat__label">лет за рулём спецтехники</div>
            </div>
            <div className="stat">
              <div className="stat__value">—</div>
              <div className="stat__label">выполненных объектов</div>
            </div>
            <div className="stat">
              <div className="stat__value">—</div>
              <div className="stat__label">клиентов по рекомендации</div>
            </div>
          </div>

          <ul className="features" style={{ marginTop: 24 }}>
            {PRINCIPLES.map(p => (
              <li key={p}>
                <CheckIcon />
                {p}
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            <button className="btn" onClick={onCallback}>
              Поговорить лично
            </button>
          </div>
        </div>

        <div className="about__photo-col" data-reveal-right>
          <PhotoSlot caption="За рулём Volvo BL71 — фото появится скоро" />
          <PhotoSlot caption="На объекте зимой — фото появится скоро" />
        </div>
      </div>
    </main>
  )
}
