import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const [label, setLabel] = useState('')
  const [big, setBig] = useState(false)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let raf = 0

    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
    }

    const render = () => {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = requestAnimationFrame(render)
    }

    const over = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('[data-cursor]')
      if (target) {
        setBig(true)
        setLabel(target.getAttribute('data-cursor') || '')
      }
    }

    const out = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('[data-cursor]')
      if (target) {
        setBig(false)
        setLabel('')
      }
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    raf = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={dotRef} className={`kk-cursor${big ? ' kk-cursor--big' : ''}`}>
      <span>{label}</span>
    </div>
  )
}
