import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BRAND, PHONE, PHONE_HREF } from '../data/site'

interface Props {
  onCallback: () => void
}

export default function Header({ onCallback }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      if (y > 320 && y > last + 6) setHidden(true)
      else if (y < last - 6 || y < 200) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden && !menuOpen ? 'is-hidden' : ''}`}>
        <div className="header__inner">
          <Link to="/" className="logo header__logo" onClick={() => setMenuOpen(false)}>
            {BRAND}
          </Link>
          <nav className="nav header__nav">
            <NavLink to="/services" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Услуги
            </NavLink>
            <NavLink to="/tractor" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Трактор
            </NavLink>
            <NavLink to="/how" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Как работаю
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Обо мне
            </NavLink>
          </nav>
          <div className="header__contacts">
            <a className="header__phone" href={PHONE_HREF}>
              <b>{PHONE}</b>
            </a>
            <button className="btn btn--small" onClick={onCallback}>
              Заявка
            </button>
            <button
              className={`burger ${menuOpen ? 'is-open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Меню"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        <Link to="/services">Услуги и цены</Link>
        <Link to="/tractor">Трактор Volvo BL71</Link>
        <Link to="/how">Как работаю</Link>
        <Link to="/about">Обо мне</Link>
        <a className="mobile-menu__phone" href={PHONE_HREF}>{PHONE}</a>
        <button className="btn btn--block" onClick={() => { setMenuOpen(false); onCallback() }}>
          Оставить заявку
        </button>
      </div>
    </>
  )
}
