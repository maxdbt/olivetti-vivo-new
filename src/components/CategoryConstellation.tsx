import type { CSSProperties } from 'react'

interface CategoryConstellationProps {
  accent: string
  className?: string
}

interface NetworkPath {
  d: string
  kind: 'accent' | 'warm' | 'secondary'
  opacity?: number
  width?: number
}

const PATHS: NetworkPath[] = [
  {
    d: 'M -20 265 C 185 403, 393 533, 632 603 C 806 654, 945 646, 1122 638',
    kind: 'accent'
  },
  {
    d: 'M -30 599 C 253 598, 421 608, 632 603 C 789 599, 923 621, 1122 638',
    kind: 'accent'
  },
  {
    d: 'M -26 870 C 182 724, 385 633, 632 603 C 792 583, 938 532, 1060 470',
    kind: 'accent'
  },
  {
    d: 'M 42 1818 C 87 1476, 118 1073, 123 695 C 126 498, 119 324, 106 184',
    kind: 'secondary',
    opacity: 0.72
  },
  {
    d: 'M 87 -16 C 217 220, 370 460, 632 603',
    kind: 'warm'
  },
  {
    d: 'M 178 -18 C 319 236, 447 465, 632 603',
    kind: 'secondary'
  },
  {
    d: 'M -18 388 C 206 512, 420 573, 632 603',
    kind: 'secondary',
    opacity: 0.76
  },
  {
    d: 'M 632 603 C 760 535, 902 505, 1060 470',
    kind: 'accent'
  },
  {
    d: 'M 1060 470 C 918 692, 794 910, 650 1198 C 565 1368, 467 1521, 340 1642',
    kind: 'accent'
  },
  {
    d: 'M 632 603 C 500 815, 385 1110, 302 1430 C 263 1578, 219 1704, 156 1818',
    kind: 'accent',
    opacity: 0.56
  },
  {
    d: 'M 632 603 C 897 692, 1124 824, 1280 1043 C 1387 1193, 1428 1360, 1413 1530',
    kind: 'accent',
    opacity: 0.62
  },
  {
    d: 'M 632 603 C 929 751, 1202 849, 1540 861 C 1812 871, 2041 829, 2268 711',
    kind: 'accent',
    opacity: 0.62
  },
  {
    d: 'M 1395 -20 C 1515 189, 1620 417, 1708 676 C 1810 973, 1915 1228, 2098 1434',
    kind: 'warm',
    opacity: 0.58
  },
  {
    d: 'M 2134 -22 C 2282 194, 2448 405, 2602 575 C 2799 792, 2920 1059, 2988 1365 C 3024 1523, 3035 1676, 3024 1819',
    kind: 'warm',
    opacity: 0.72
  },
  {
    d: 'M 2304 186 C 2540 269, 2732 405, 2853 598 C 2983 807, 3048 1091, 3041 1390 C 3037 1542, 3020 1678, 2981 1819',
    kind: 'accent'
  },
  {
    d: 'M 2505 425 C 2710 528, 2868 695, 2951 898 C 3028 1087, 3052 1296, 3036 1505',
    kind: 'accent',
    opacity: 0.68
  },
  {
    d: 'M 2287 1176 C 2444 1127, 2614 1142, 2743 1244 C 2891 1361, 2967 1560, 2950 1818',
    kind: 'accent',
    opacity: 0.55
  },
  {
    d: 'M 1944 1236 C 2141 1191, 2262 1212, 2385 1301 C 2534 1409, 2638 1582, 2681 1819',
    kind: 'accent',
    opacity: 0.52
  }
]

function strokeFor(kind: NetworkPath['kind'], accent: string) {
  if (kind === 'warm') return '#ff5a12'
  if (kind === 'secondary') return '#ff2412'
  return accent
}

export function CategoryConstellation({ accent, className = '' }: CategoryConstellationProps) {
  return (
    <svg
      aria-hidden="true"
      className={`category-constellation ${className}`.trim()}
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      style={{ '--constellation-accent': accent, pointerEvents: 'none' } as CSSProperties}
      viewBox="0 0 3200 1800"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        className="category-constellation__paths"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {PATHS.map((path, index) => (
          <path
            className={`category-constellation__path category-constellation__path--${path.kind}`}
            d={path.d}
            key={`${path.kind}-${index}`}
            pathLength="1"
            stroke={strokeFor(path.kind, accent)}
            strokeOpacity={path.opacity ?? 0.84}
            strokeWidth={path.width ?? 2}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  )
}
