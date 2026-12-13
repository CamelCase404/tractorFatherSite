import { Link } from 'react-router-dom'
import { BRAND, OWNER_SHORT, PHONE, PHONE_HREF, HOURS, EMAIL } from '../data/site'
import { TractorIcon } from './illustrations'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <Link to="/" className="logo">
              <TractorIcon />
              {BRAND}
            </Link>
            <p className="footer__about">
              Экскаватор-погрузчик Volvo BL71 с оператором: копка, погрузка, планировка,
              расчистка снега, демонтаж. Владелец машины — {OWNER_SHORT}.
              Санкт-Петербург и Ленобласть.
            </p>
          </div>
          <nav className="footer__nav">
            <Link to="/services">Услуги и цены</Link>
            <Link to="/tractor">Трактор Volvo BL71</Link>
            <Link to="/about">Обо мне</Link>
          </nav>
          <div className="footer__contacts">
            <a className="footer__phone" href={PHONE_HREF}>{PHONE}</a>
            <span>{HOURS}</span>
            <a className="footer__mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
        <div className="footer__note">
          <span>© 2026 {BRAND}, ИП Соколов, ИНН 7812345678</span>
          <span>СПб, ул. Пулковская, 12к3</span>
        </div>
      </div>
    </footer>
  )
}
