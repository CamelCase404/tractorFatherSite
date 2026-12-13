import { Link } from 'react-router-dom'
import { LogoMark } from './illustrations'

interface Props {
  onCallback: () => void
}

export default function Header({ onCallback }: Props) {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo">
          <LogoMark />
          TractorFather
        </Link>
        <nav className="nav">
          <Link to="/#catalog">Автопарк</Link>
          <Link to="/#advantages">Как работаем</Link>
          <Link to="/#contacts">Контакты</Link>
        </nav>
        <div className="header__contacts">
          <a className="header__phone" href="tel:+79214567890">
            <b>+7 (921) 456-78-90</b>
            <span>ежедневно 7:00–22:00</span>
          </a>
          <button className="btn btn--small" onClick={onCallback}>
            Заказать звонок
          </button>
        </div>
      </div>
    </header>
  )
}
