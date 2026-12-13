import { useEffect, useState, type FormEvent } from 'react'
import { tractors } from '../data/tractors'
import { submitRentRequest } from '../api/rent'
import { CloseIcon, SuccessIcon } from './illustrations'

export interface RentModalState {
  open: boolean
  mode: 'rent' | 'callback'
  tractorId: string | null
}

interface Props {
  state: RentModalState
  onClose: () => void
}

function formatPhone(raw: string): string {
  let d = raw.replace(/\D/g, '')
  if (!d) return ''
  if (d.startsWith('7') || d.startsWith('8')) d = d.slice(1)
  d = d.slice(0, 10)
  const p = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)]
  let out = '+7'
  if (p[0]) out += ` (${p[0]}`
  if (p[0].length === 3) out += ')'
  if (p[1]) out += ` ${p[1]}`
  if (p[2]) out += `-${p[2]}`
  if (p[3]) out += `-${p[3]}`
  return out
}

export default function RentModal({ state, onClose }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  useEffect(() => {
    if (state.open) {
      setName('')
      setPhone('')
      setErrors({})
      setStatus('idle')
    }
  }, [state.open])

  useEffect(() => {
    if (!state.open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [state.open, onClose])

  if (!state.open) return null

  const tractor = state.tractorId ? tractors.find(t => t.id === state.tractorId) : undefined

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (name.trim().length < 2) next.name = 'Введите имя — минимум две буквы'
    if (phone.replace(/\D/g, '').length !== 11) next.phone = 'Телефон полностью: +7 (999) 123-45-67'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setStatus('sending')
    await submitRentRequest({ tractorId: state.tractorId, name: name.trim(), phone })
    setStatus('done')
  }

  return (
    <div
      className="overlay"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal" role="dialog" aria-modal="true">
        <button className="modal__close" onClick={onClose} aria-label="Закрыть">
          <CloseIcon />
        </button>

        {status === 'done' ? (
          <div className="success">
            <SuccessIcon />
            <div>
              <h3 className="success__title">Заявка принята</h3>
              <p className="success__text">
                {tractor
                  ? `Перезвоним в течение 15 минут и подтвердим аренду «${tractor.name}». Диспетчер на связи с 7:00 до 22:00.`
                  : 'Перезвоним в течение 15 минут в рабочее время — с 7:00 до 22:00.'}
              </p>
              <button className="btn" onClick={onClose}>
                Понятно
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3 className="modal__title">{state.mode === 'rent' ? 'Аренда техники' : 'Заказать звонок'}</h3>
            <p className="modal__sub">
              {tractor
                ? `Машина: ${tractor.name}. Менеджер согласует дату и время подачи на объект.`
                : 'Оставьте контакты — перезвоним и ответим на вопросы по технике и ценам.'}
            </p>
            <form onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="rent-name">Имя</label>
                <input
                  id="rent-name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Например, Сергей"
                  autoFocus
                />
                {errors.name && <p className="field__error">{errors.name}</p>}
              </div>
              <div className="field">
                <label htmlFor="rent-phone">Телефон</label>
                <input
                  id="rent-phone"
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(formatPhone(e.target.value))}
                  placeholder="+7 (___) ___-__-__"
                />
                {errors.phone && <p className="field__error">{errors.phone}</p>}
              </div>
              <div className="modal__actions">
                <button className="btn btn--block" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
                </button>
              </div>
              <p className="modal__consent">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных. Контакты никому не передаём.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
