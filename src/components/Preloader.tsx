import { useEffect, useState } from 'react'

export function Preloader() {
  const [hiding, setHiding] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const hideTimer = setTimeout(() => setHiding(true), 1500)
    const removeTimer = setTimeout(() => setGone(true), 2450)
    return () => {
      clearTimeout(hideTimer)
      clearTimeout(removeTimer)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`kk-preloader${hiding ? ' kk-preloader--out' : ''}`} aria-hidden="true">
      <div className="kk-preloader-word">
        <span>KENNY</span>
      </div>
      <div className="kk-preloader-word">
        <span>KREATIVE</span>
      </div>
      <div className="kk-preloader-bar">
        <div className="kk-preloader-bar-fill" />
      </div>
    </div>
  )
}
