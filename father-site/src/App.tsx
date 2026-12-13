import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import RentModal, { type RentModalState } from './components/RentModal'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ServicePage from './pages/ServicePage'
import TractorPage from './pages/TractorPage'
import HowPage from './pages/HowPage'
import AboutPage from './pages/AboutPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const [modal, setModal] = useState<RentModalState>({ open: false, mode: 'callback' })

  const openRent = () => setModal({ open: true, mode: 'rent' })
  const openCallback = () => setModal({ open: true, mode: 'callback' })
  const closeModal = () => setModal(m => ({ ...m, open: false }))

  return (
    <>
      <ScrollToTop />
      <Header onCallback={openCallback} />
      <Routes>
        <Route path="/" element={<HomePage onCallback={openCallback} />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:id" element={<ServicePage onCallback={openCallback} />} />
        <Route path="/tractor" element={<TractorPage onRent={openRent} />} />
        <Route path="/how" element={<HowPage />} />
        <Route path="/about" element={<AboutPage onCallback={openCallback} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <RentModal state={modal} onClose={closeModal} />
    </>
  )
}
