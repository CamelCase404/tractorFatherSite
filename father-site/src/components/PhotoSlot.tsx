import { CameraIcon } from './illustrations'

interface Props {
  caption: string
  /* Когда появится фото: положи файл в public/photos/ и передай src="/photos/имя.jpg" */
  src?: string
}

export default function PhotoSlot({ caption, src }: Props) {
  return (
    <figure className="photo">
      {src ? (
        <img src={src} alt={caption} />
      ) : (
        <div className="photo__empty">
          <CameraIcon />
          <span>Фото скоро будет</span>
        </div>
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
