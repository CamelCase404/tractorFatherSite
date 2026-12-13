import { useEffect, useState } from 'react'
import { CameraIcon } from './illustrations'

interface Props {
  caption: string
  src?: string
}

export default function PhotoSlot({ caption, src }: Props) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <figure className={`photo ${src ? 'photo--clickable' : ''}`}>
      {src ? (
        <img src={src} alt={caption} onClick={() => setOpen(true)} />
      ) : (
        <div className="photo__empty">
          <CameraIcon />
          <span>Фото скоро будет</span>
        </div>
      )}
      <figcaption>{caption}</figcaption>

      {open && src && (
        <div className="lightbox" onClick={() => setOpen(false)}>
          <button className="lightbox__close" onClick={() => setOpen(false)} aria-label="Закрыть">
            ×
          </button>
          <img src={src} alt={caption} onClick={e => e.stopPropagation()} />
          <div className="lightbox__caption">{caption}</div>
        </div>
      )}
    </figure>
  )
}
