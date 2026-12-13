import { Link } from 'react-router-dom'
import { LogoMark } from './illustrations'

export default function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="container">
        <div className="footer__inner">
          <div>
            <Link to="/" className="logo">
              <LogoMark />
              TractorFather
            </Link>
            <p className="footer__about">
              Аренда тракторов-экскаваторов с экипажем в Санкт-Петербурге и Ленобласти. Работаем с 2019 года.
            </p>
          </div>
          <div className="footer__contacts">
            <a className="footer__phone" href="tel:+79214567890">+7 (921) 456-78-90</a>
            <span>ежедневно 7:00–22:00</span>
            <a className="footer__mail" href="mailto:arena@tractorfather.ru">arena@tractorfather.ru</a>
          </div>
        </div>
        <div className="footer__note">
          <span>© 2026 ООО «ТракторФазер», ИНН 7812345678</span>
          <span>СПб, ул. Пулковская, 12к3</span>
        </div>
      </div>
    </footer>
  )
}
