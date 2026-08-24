import { useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'

export function MagneticButton({
  children,
  onClick,
  className = '',
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
}) {
  const ref = useRef<HTMLButtonElement | null>(null)

  const onMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    node.style.transform = `translate(${x * 0.28}px, ${y * 0.35}px)`
  }

  const onMouseLeave = () => {
    const node = ref.current
    if (!node) return
    node.style.transform = 'translate(0px, 0px)'
  }

  return (
    <button
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      data-cursor="VIEW"
      className={`kk-magnetic ${className}`}
    >
      {children}
    </button>
  )
}
