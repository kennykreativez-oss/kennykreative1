import { useEffect, useRef } from 'react'

/** A glossy liquid "sculpture" built from layered CSS gradients that tilts toward the cursor. */
export function LiquidSculpture() {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const blobRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const blob = blobRef.current
    if (!wrap || !blob) return

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      blob.style.setProperty('--tiltX', `${(-py * 18).toFixed(2)}deg`)
      blob.style.setProperty('--tiltY', `${(px * 22).toFixed(2)}deg`)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div ref={wrapRef} className="relative w-full h-full flex items-center justify-center [perspective:1400px]">
      {/* soft ambient glows */}
      <div
        className="kk-glow"
        style={{
          width: 420,
          height: 420,
          background: 'radial-gradient(circle, rgba(139,92,246,0.55), transparent 70%)',
          top: '8%',
          left: '4%',
          animation: 'kk-pulse-glow 6s ease-in-out infinite',
        }}
      />
      <div
        className="kk-glow"
        style={{
          width: 340,
          height: 340,
          background: 'radial-gradient(circle, rgba(255,122,61,0.5), transparent 70%)',
          bottom: '6%',
          right: '8%',
          animation: 'kk-pulse-glow 7s ease-in-out infinite 1s',
        }}
      />

      {/* main liquid blob, floats + rotates + tilts with cursor */}
      <div
        style={{
          animation: 'kk-float 7s ease-in-out infinite',
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          ref={blobRef}
          className="relative"
          style={{
            width: 'min(420px, 68vw)',
            height: 'min(420px, 68vw)',
            transform: 'rotateX(var(--tiltX, 0deg)) rotateY(var(--tiltY, 0deg))',
            transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'conic-gradient(from 210deg at 35% 30%, #ffe3cf, #ff7a3d 22%, #c471ed 48%, #5b21b6 70%, #ff7a3d 92%, #ffe3cf)',
              animation: 'kk-blob-morph 9s ease-in-out infinite, kk-spin-slow 22s linear infinite',
              boxShadow:
                '0 40px 90px -20px rgba(91,33,182,0.55), inset -20px -20px 60px rgba(0,0,0,0.35), inset 20px 20px 50px rgba(255,255,255,0.18)',
              filter: 'saturate(1.15)',
            }}
          />
          <div
            className="absolute inset-0 mix-blend-screen opacity-70"
            style={{
              background: 'radial-gradient(circle at 30% 22%, rgba(255,255,255,0.85), transparent 42%)',
              animation: 'kk-blob-morph 9s ease-in-out infinite reverse',
            }}
          />
        </div>
      </div>

      {/* floating glass card */}
      <div
        className="kk-glass absolute hidden sm:flex items-center gap-3 px-4 py-3"
        style={{ top: '12%', right: '2%', animation: 'kk-float-sm 5.5s ease-in-out infinite' }}
      >
        <div className="w-8 h-8 rounded-full" style={{ background: 'linear-gradient(135deg,#8b5cf6,#ff7a3d)' }} />
        <div className="text-xs">
          <div className="font-semibold">Live build</div>
          <div className="text-[10px] text-[color:var(--kk-ink-dim)]">deploying…</div>
        </div>
      </div>

      {/* small sphere */}
      <div
        className="absolute rounded-full hidden sm:block"
        style={{
          width: 46,
          height: 46,
          bottom: '18%',
          left: '6%',
          background: 'radial-gradient(circle at 35% 30%, #fff, #ff7a3d 60%, #5b21b6)',
          boxShadow: '0 10px 30px rgba(255,122,61,0.5)',
          animation: 'kk-float-sm 4.2s ease-in-out infinite 0.4s',
        }}
      />
      <div
        className="absolute rounded-full hidden sm:block"
        style={{
          width: 16,
          height: 16,
          top: '30%',
          left: '0%',
          background: '#ff7a3d',
          boxShadow: '0 0 20px 6px rgba(255,122,61,0.7)',
          animation: 'kk-float-sm 3.2s ease-in-out infinite 0.9s',
        }}
      />
      <div
        className="absolute rounded-full hidden sm:block"
        style={{
          width: 10,
          height: 10,
          bottom: '32%',
          right: '4%',
          background: '#c4b5fd',
          boxShadow: '0 0 16px 5px rgba(139,92,246,0.7)',
          animation: 'kk-float-sm 3.8s ease-in-out infinite 0.2s',
        }}
      />
    </div>
  )
}
