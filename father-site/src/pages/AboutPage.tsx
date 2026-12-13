import { useReveal } from '../lib/reveal'
import PhotoSlot from '../components/PhotoSlot'
import { CheckIcon } from '../components/illustrations'
import { OWNER_NAME } from '../data/site'
import AnimatedStat from '../components/AnimatedStat'

interface Props {
  onCallback: () => void
}

const PRINCIPLES = [
  'Приезжаю в согласованное время, а не «подъеду в течение дня».',
  'Цену, названную по телефону, не меняю на объекте.',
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
              Я сам работаю на своём тракторе: тот, кто отвечает вам по телефону, приедет на объект
              и сядет в кабину. За рулём спецтехники <b>больше 10 лет</b>, Volvo BL71 купил в <b>20— году</b>,
              и с тех пор это мой основной трактор.
            </p>
            <p>
              За это время <b>закрыл более 100 заказов</b>: от траншей под воду и электрику до зимнего
              содержания парковок. Половину заказов приносят постоянные клиенты и их соседи.
            </p>
            <p>
              Трактор обслуживается по регламенту и на оригинальных запчастях: мне дешевле
              предупредить поломку, чем стоять на вашем объекте и терять ваш день.
            </p>
          </div>

          <div className="stats">
            <AnimatedStat target={10} suffix="+" label="лет за рулём спецтехники" />
            <AnimatedStat target={100} suffix="+" label="выполненных заказов" />
            <AnimatedStat target={50} suffix="%" label="клиентов по рекомендации" />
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
          <PhotoSlot src="/photos/tractor6.jpg" caption="За рулём Volvo BL71" />
          <PhotoSlot src="/photos/tractor7.jpg" caption="На объекте" />
        </div>
      </div>
    </main>
  )
}
