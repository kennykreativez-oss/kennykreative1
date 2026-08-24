import type { ReactNode } from 'react'
import { useReveal } from '@/lib/useScrollFx'

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: 0 | 1 | 2 | 3 | 4
}) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  const delayClass = delay ? `kk-reveal-delay-${delay}` : ''

  return (
    <div ref={ref} className={`kk-reveal ${delayClass} ${visible ? 'kk-in' : ''} ${className}`}>
      {children}
    </div>
  )
}
