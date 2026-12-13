import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import RentModal, { type RentModalState } from './components/RentModal'
import HomePage from './pages/HomePage'
import TractorPage from './pages/TractorPage'

export default function App() {
  const [modal, setModal] = useState<RentModalState>({ open: false, mode: 'rent', tractorId: null })

  const openRent = (tractorId: string) => setModal({ open: true, mode: 'rent', tractorId })
  const openCallback = () => setModal({ open: true, mode: 'callback', tractorId: null })
  const closeModal = () => setModal(m => ({ ...m, open: false }))

  return (
    <>
      <Header onCallback={openCallback} />
      <Routes>
        <Route path="/" element={<HomePage onCallback={openCallback} />} />
        <Route path="/tractor/:id" element={<TractorPage onRent={openRent} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <RentModal state={modal} onClose={closeModal} />
    </>
  )
}
