import { useEffect, useRef, useState } from 'react'
import { CubeIcon } from './illustrations'

/* Положи файл модели в public/models/volvo-bl71.glb — и она закрутится здесь. */
const MODEL_SRC = '/models/volvo-bl71.glb'

export default function ModelViewer() {
  const hostRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const el = document.createElement('model-viewer')
    el.setAttribute('src', MODEL_SRC)
    el.setAttribute('alt', '3D-модель экскаватора-погрузчика Volvo BL71')
    el.setAttribute('auto-rotate', '')
    el.setAttribute('camera-controls', '')
    el.setAttribute('rotation-per-second', '18deg')
    el.setAttribute('shadow-intensity', '0')
    const onLoad = () => setReady(true)
    const onError = () => setFailed(true)
    el.addEventListener('load', onLoad)
    el.addEventListener('error', onError)
    host.appendChild(el)
    const timer = window.setTimeout(() => {
      if (!ready) setFailed(true)
    }, 6000)
    return () => {
      window.clearTimeout(timer)
      el.removeEventListener('load', onLoad)
      el.removeEventListener('error', onError)
      host.removeChild(el)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="model-box">
      {!failed && <div className="model-box__host" ref={hostRef} />}
      {failed && (
        <div className="model-box__fallback">
          <CubeIcon />
          <span>
            Здесь будет крутиться 3D-модель Volvo BL71. Положи файл volvo-bl71.glb
            в папку public/models — и модель появится сама: её можно вращать мышью.
          </span>
        </div>
      )}
    </div>
  )
}
