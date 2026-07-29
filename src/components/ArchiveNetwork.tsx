import type { CSSProperties } from 'react'

type NetworkVariant = 'accent' | 'mixed' | 'quiet'

interface ArchiveNetworkProps {
  accent?: string
  variant?: NetworkVariant
  className?: string
}

const palette = ['#ff2b1b', '#f20574', '#008ee8', '#19b43d', '#ffbf00', '#8256c5', '#00bca9']

const dots = [
  { x: 4, y: 12, size: 22 },
  { x: 8, y: 28, size: 12 },
  { x: 13, y: 75, size: 18 },
  { x: 17, y: 18, size: 10 },
  { x: 22, y: 58, size: 14 },
  { x: 27, y: 86, size: 20 },
  { x: 33, y: 9, size: 15 },
  { x: 38, y: 35, size: 11 },
  { x: 42, y: 73, size: 18 },
  { x: 48, y: 18, size: 14 },
  { x: 53, y: 90, size: 11 },
  { x: 58, y: 42, size: 18 },
  { x: 63, y: 12, size: 11 },
  { x: 68, y: 78, size: 16 },
  { x: 73, y: 28, size: 20 },
  { x: 77, y: 62, size: 12 },
  { x: 82, y: 91, size: 17 },
  { x: 87, y: 15, size: 14 },
  { x: 91, y: 49, size: 20 },
  { x: 96, y: 75, size: 12 },
  { x: 11, y: 92, size: 9 },
  { x: 31, y: 51, size: 9 },
  { x: 51, y: 55, size: 10 },
  { x: 71, y: 48, size: 9 },
  { x: 90, y: 34, size: 9 }
]

const lines = [
  { x: 2, y: 19, length: 34, angle: 21 },
  { x: 9, y: 76, length: 40, angle: -25 },
  { x: 24, y: 57, length: 34, angle: -47 },
  { x: 32, y: 10, length: 37, angle: 28 },
  { x: 49, y: 56, length: 42, angle: -18 },
  { x: 57, y: 42, length: 37, angle: 34 },
  { x: 69, y: 79, length: 31, angle: -49 },
  { x: 73, y: 28, length: 32, angle: 12 },
  { x: 82, y: 91, length: 32, angle: -73 }
]

const arcs = [
  { x: -12, y: -36, size: 82, rotate: 18 },
  { x: 18, y: 24, size: 92, rotate: -20 },
  { x: 58, y: -20, size: 76, rotate: 48 },
  { x: 67, y: 44, size: 66, rotate: 8 }
]

function colorFor(index: number, variant: NetworkVariant, accent: string) {
  if (variant === 'mixed') return palette[index % palette.length]
  if (variant === 'quiet') return index % 3 === 0 ? accent : '#494949'
  return accent
}

export function ArchiveNetwork({
  accent = '#f20574',
  variant = 'accent',
  className = ''
}: ArchiveNetworkProps) {
  return (
    <div
      className={`archive-network archive-network--${variant} ${className}`.trim()}
      style={{ '--network-accent': accent } as CSSProperties}
      aria-hidden="true"
    >
      {arcs.map((arc, index) => (
        <span
          className="archive-network__arc"
          key={`arc-${index}`}
          style={{
            '--network-x': `${arc.x}%`,
            '--network-y': `${arc.y}%`,
            '--network-size': `${arc.size}vmax`,
            '--network-rotate': `${arc.rotate}deg`,
            '--network-color': colorFor(index + 2, variant, accent)
          } as CSSProperties}
        />
      ))}
      {lines.map((line, index) => (
        <span
          className="archive-network__line"
          key={`line-${index}`}
          style={{
            '--network-x': `${line.x}%`,
            '--network-y': `${line.y}%`,
            '--network-length': `${line.length}vmax`,
            '--network-rotate': `${line.angle}deg`,
            '--network-color': colorFor(index, variant, accent)
          } as CSSProperties}
        />
      ))}
      {dots.map((dot, index) => (
        <span
          className="archive-network__dot"
          key={`dot-${index}`}
          style={{
            '--network-x': `${dot.x}%`,
            '--network-y': `${dot.y}%`,
            '--network-size': `${dot.size}px`,
            '--network-delay': `${(index % 7) * -0.7}s`,
            '--network-color': colorFor(index, variant, accent)
          } as CSSProperties}
        />
      ))}
    </div>
  )
}
