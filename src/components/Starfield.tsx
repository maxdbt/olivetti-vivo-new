import { useEffect, useRef } from 'react'

interface StarfieldProps {
  animation?: boolean
  className?: string
}

interface Star {
  x: number
  y: number
  r: number
  a: number
  tw: number
  sp: number
  dr: number
}

// Sfondo ambientale: polvere di stelle con lento drift parallasse.
export function Starfield({ animation = true, className = '' }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<Star[]>([])
  const rafRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let dpr = 1

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round((w * h) / 9000)
      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.3,
        a: Math.random() * 0.5 + 0.08,
        tw: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.6 + 0.15, // velocità parallasse
        dr: Math.random() * 0.008 + 0.002 // frequenza scintillio
      }))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const stars = starsRef.current
      for (const s of stars) {
        const tw = animation ? 0.6 + 0.4 * Math.sin(t * s.dr + s.tw) : 1
        ctx.beginPath()
        ctx.globalAlpha = s.a * tw
        ctx.fillStyle = '#cfcfcf'
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const loop = (t: number) => {
      if (animation) {
        const stars = starsRef.current
        for (const s of stars) {
          s.y -= s.sp * 0.15
          if (s.y < -2) {
            s.y = h + 2
            s.x = Math.random() * w
          }
        }
      }
      draw(t)
      rafRef.current = requestAnimationFrame(loop)
    }

    build()
    if (animation) {
      rafRef.current = requestAnimationFrame(loop)
    } else {
      draw(0)
    }

    window.addEventListener('resize', build)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', build)
    }
  }, [animation])

  return (
    <canvas
      ref={canvasRef}
      className={`starfield ${className}`.trim()}
      aria-hidden="true"
    />
  )
}
