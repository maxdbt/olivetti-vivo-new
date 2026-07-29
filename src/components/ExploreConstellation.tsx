import type { CSSProperties } from 'react'

export type ExploreConstellationSlug =
  | 'storia-aziendale'
  | 'tecnologia'
  | 'pubblicita-design'
  | 'architettura'
  | 'prodotti'
  | 'attivita-sociali'
  | 'personaggi'
  | 'iniziative-culturali'
  | 'lavoro'

interface ExploreConstellationProps {
  activeSlug?: string | null
  reducedMotion?: boolean
  className?: string
}

interface Microcluster {
  x: number
  y: number
  scale?: number
  rotation?: number
}

interface Family {
  slug: ExploreConstellationSlug
  color: string
  clusters: Microcluster[]
}

interface ClusterReference {
  slug: ExploreConstellationSlug
  index: number
}

interface OrbitCurve {
  family: ExploreConstellationSlug
  from: ClusterReference
  to: ClusterReference
  referencePath: string
  extensionBend?: number
}

interface CubicSegment {
  controlOne: { x: number; y: number }
  controlTwo: { x: number; y: number }
  end: { x: number; y: number }
}

const DOTS = [
  { x: -27, y: -17 },
  { x: 0, y: -31 },
  { x: 28, y: -15 },
  { x: 27, y: 18 },
  { x: 0, y: 32 },
  { x: -28, y: 17 }
] as const

const FAMILIES: Family[] = [
  {
    slug: 'storia-aziendale',
    color: '#f36c00',
    clusters: [
      { x: 1262, y: 59, rotation: -8 },
      { x: 1447, y: 105, scale: 0.92, rotation: 9 },
      { x: 1462, y: 296, rotation: 18 },
      { x: 1283, y: 370, scale: 1.08, rotation: -4 },
      { x: 1161, y: 222, scale: 0.96, rotation: 12 }
    ]
  },
  {
    slug: 'tecnologia',
    color: '#ff2412',
    clusters: [
      { x: 1713, y: 138, rotation: 7 },
      { x: 1894, y: 78, scale: 1.04, rotation: -4 },
      { x: 2008, y: 234, rotation: 16 },
      { x: 1714, y: 331, scale: 0.95, rotation: -12 },
      { x: 1896, y: 388, scale: 1.02, rotation: 8 }
    ]
  },
  {
    slug: 'pubblicita-design',
    color: '#00b7a6',
    clusters: [
      { x: 936, y: 378, scale: 0.93, rotation: -11 },
      { x: 759, y: 457, scale: 1.05, rotation: 12 },
      { x: 1071, y: 503, rotation: -5 },
      { x: 795, y: 642, scale: 0.94, rotation: 8 },
      { x: 981, y: 674, scale: 1.01, rotation: -7 }
    ]
  },
  {
    slug: 'architettura',
    color: '#ed006a',
    clusters: [
      { x: 2188, y: 429, scale: 0.98, rotation: 9 },
      { x: 2365, y: 501, scale: 1.03, rotation: -7 },
      { x: 2059, y: 576, rotation: 15 },
      { x: 2167, y: 740, scale: 0.93, rotation: -11 },
      { x: 2352, y: 692, scale: 1.01, rotation: 6 }
    ]
  },
  {
    slug: 'prodotti',
    color: '#8b5bc5',
    clusters: [
      { x: 714, y: 896, scale: 0.96, rotation: -8 },
      { x: 902, y: 920, scale: 1.05, rotation: 6 },
      { x: 637, y: 1067, scale: 0.91, rotation: 13 },
      { x: 782, y: 1195, rotation: -13 },
      { x: 946, y: 1105, scale: 0.98, rotation: 9 }
    ]
  },
  {
    slug: 'attivita-sociali',
    color: '#f9bd00',
    clusters: [
      { x: 2178, y: 994, scale: 0.97, rotation: 10 },
      { x: 2366, y: 959, scale: 1.02, rotation: -9 },
      { x: 2152, y: 1182, scale: 0.94, rotation: -4 },
      { x: 2457, y: 1128, rotation: 13 },
      { x: 2323, y: 1266, scale: 1.04, rotation: -6 }
    ]
  },
  {
    slug: 'personaggi',
    color: '#ff4a13',
    clusters: [
      { x: 1040, y: 1337, scale: 0.95, rotation: -5 },
      { x: 881, y: 1438, scale: 1.04, rotation: 12 },
      { x: 1188, y: 1463, rotation: -9 },
      { x: 935, y: 1629, scale: 0.91, rotation: 6 },
      { x: 1127, y: 1635, scale: 1.02, rotation: -11 }
    ]
  },
  {
    slug: 'iniziative-culturali',
    color: '#18b53e',
    clusters: [
      { x: 1997, y: 1383, scale: 0.96, rotation: 11 },
      { x: 2163, y: 1477, rotation: -7 },
      { x: 1854, y: 1511, scale: 1.06, rotation: -10 },
      { x: 1930, y: 1685, scale: 0.91, rotation: 8 },
      { x: 2122, y: 1666, scale: 0.98, rotation: 5 }
    ]
  },
  {
    slug: 'lavoro',
    color: '#008ee8',
    clusters: [
      { x: 1417, y: 1570, scale: 0.96, rotation: -8 },
      { x: 1609, y: 1565, scale: 1.04, rotation: 10 },
      { x: 1370, y: 1741, rotation: 5 },
      { x: 1492, y: 1841, scale: 0.92, rotation: -12 },
      { x: 1678, y: 1725, scale: 1.01, rotation: 7 }
    ]
  }
]

function referenceCurve(
  family: ExploreConstellationSlug,
  fromIndex: number,
  toSlug: ExploreConstellationSlug,
  toIndex: number,
  referencePath: string,
  extensionBend?: number
): OrbitCurve {
  return {
    family,
    from: { slug: family, index: fromIndex },
    to: { slug: toSlug, index: toIndex },
    referencePath,
    extensionBend
  }
}

const ORBIT_CURVES: OrbitCurve[] = [
  referenceCurve('storia-aziendale', 0, 'storia-aziendale', 1, 'M 1353 102 C 1396 107, 1460 118, 1509 132'),
  referenceCurve('storia-aziendale', 1, 'storia-aziendale', 2, 'M 1537 127 C 1580 150, 1588 215, 1560 255'),
  referenceCurve('storia-aziendale', 2, 'personaggi', 2, 'M 1558 284 C 1692 389, 1765 548, 1745 790 C 1719 1085, 1514 1327, 1285 1482'),
  referenceCurve('storia-aziendale', 3, 'personaggi', 2, 'M 1394 390 C 1380 628, 1373 896, 1343 1320 C 1335 1421, 1323 1451, 1284 1482'),
  referenceCurve('storia-aziendale', 3, 'prodotti', 4, 'M 1394 390 C 1328 665, 1245 905, 1077 1112'),
  referenceCurve('storia-aziendale', 4, 'personaggi', 4, 'M 1262 223 C 908 266, 602 501, 609 864 C 619 1248, 821 1431, 1074 1450'),
  referenceCurve('storia-aziendale', 4, 'storia-aziendale', 0, 'M 1273 237 C 1300 180, 1320 130, 1353 102'),

  referenceCurve('tecnologia', 0, 'storia-aziendale', 2, 'M 1763 174 C 1678 207, 1610 245, 1558 284'),
  referenceCurve('tecnologia', 1, 'attivita-sociali', 1, 'M 1931 126 C 2175 111, 2405 219, 2502 433 C 2607 668, 2583 878, 2378 926'),
  referenceCurve('tecnologia', 3, 'personaggi', 0, 'M 1765 352 C 1706 551, 1590 719, 1423 835 C 1310 914, 1234 1046, 1178 1210'),
  referenceCurve('tecnologia', 3, 'architettura', 2, 'M 1765 352 C 1850 458, 1898 520, 2049 554'),
  referenceCurve('tecnologia', 4, 'architettura', 2, 'M 1937 389 C 1994 459, 2014 505, 2049 554'),
  referenceCurve('tecnologia', 2, 'tecnologia', 1, 'M 2044 259 C 2008 220, 1980 173, 1931 126'),

  referenceCurve('pubblicita-design', 0, 'pubblicita-design', 2, 'M 933 452 C 970 414, 1030 379, 1058 374'),
  referenceCurve('pubblicita-design', 0, 'iniziative-culturali', 2, 'M 1087 359 C 1163 481, 1266 655, 1423 797', -90),
  referenceCurve('pubblicita-design', 2, 'iniziative-culturali', 0, 'M 1201 488 C 1251 575, 1328 659, 1423 797', 50),
  referenceCurve('pubblicita-design', 4, 'prodotti', 0, 'M 1123 651 C 1011 685, 902 743, 875 850'),
  referenceCurve('pubblicita-design', 1, 'prodotti', 3, 'M 933 452 C 756 613, 786 927, 960 1100'),
  referenceCurve('pubblicita-design', 2, 'iniziative-culturali', 0, 'M 1201 488 C 1439 733, 1705 1038, 2009 1261'),
  referenceCurve('pubblicita-design', 3, 'pubblicita-design', 0, 'M 900 600 C 920 550, 925 500, 933 452'),

  referenceCurve('architettura', 0, 'architettura', 2, 'M 2188 451 C 2149 485, 2103 525, 2079 548'),
  referenceCurve('architettura', 1, 'attivita-sociali', 1, 'M 2336 500 C 2443 558, 2511 699, 2440 828 C 2415 874, 2384 900, 2350 901'),
  referenceCurve('architettura', 2, 'prodotti', 1, 'M 2051 555 C 1851 524, 1654 569, 1423 797', 60),
  referenceCurve('architettura', 2, 'personaggi', 2, 'M 2051 555 C 1938 604, 1838 693, 1745 790', 80),
  referenceCurve('architettura', 3, 'lavoro', 1, 'M 2265 691 C 2158 784, 2094 855, 1994 924', 60),
  referenceCurve('architettura', 3, 'lavoro', 0, 'M 2265 691 C 2129 837, 1910 1001, 1710 1120', 80),
  referenceCurve('architettura', 4, 'architettura', 1, 'M 2380 660 C 2370 590, 2355 535, 2336 500'),

  referenceCurve('prodotti', 0, 'pubblicita-design', 4, 'M 874 850 C 918 808, 976 746, 1123 651'),
  referenceCurve('prodotti', 1, 'attivita-sociali', 2, 'M 1067 851 C 1207 863, 1292 926, 1423 1040', -80),
  referenceCurve('prodotti', 2, 'prodotti', 0, 'M 814 992 C 758 952, 724 901, 705 821'),
  referenceCurve('prodotti', 3, 'attivita-sociali', 2, 'M 961 1098 C 1110 1053, 1217 1060, 1344 1078', 60),
  referenceCurve('prodotti', 0, 'personaggi', 0, 'M 874 850 C 780 1015, 815 1164, 1019 1320'),
  referenceCurve('prodotti', 1, 'lavoro', 0, 'M 1067 851 C 1240 872, 1412 1037, 1532 1447'),
  referenceCurve('prodotti', 4, 'prodotti', 1, 'M 1100 1010 C 1090 955, 1080 900, 1067 851'),

  referenceCurve('attivita-sociali', 0, 'attivita-sociali', 1, 'M 2191 915 C 2245 898, 2295 896, 2320 899'),
  referenceCurve('attivita-sociali', 1, 'architettura', 4, 'M 2349 899 C 2414 850, 2463 791, 2469 696'),
  referenceCurve('attivita-sociali', 2, 'attivita-sociali', 4, 'M 2181 1074 C 2225 1119, 2264 1140, 2291 1152'),
  referenceCurve('attivita-sociali', 3, 'attivita-sociali', 4, 'M 2420 1036 C 2350 1058, 2321 1100, 2291 1152'),
  referenceCurve('attivita-sociali', 4, 'prodotti', 1, 'M 2291 1152 C 2084 1170, 1855 1077, 1710 940', 120),
  referenceCurve('attivita-sociali', 4, 'lavoro', 1, 'M 2291 1152 C 2123 1110, 1900 1118, 1698 1399'),
  referenceCurve('attivita-sociali', 4, 'attivita-sociali', 3, 'M 2290 1160 C 2340 1135, 2390 1090, 2420 1036'),

  referenceCurve('personaggi', 0, 'personaggi', 1, 'M 1034 1318 C 1120 1348, 1158 1401, 1181 1437'),
  referenceCurve('personaggi', 2, 'personaggi', 0, 'M 1209 1458 C 1224 1420, 1246 1372, 1255 1350'),
  referenceCurve('personaggi', 2, 'personaggi', 4, 'M 1283 1337 C 1350 1355, 1404 1402, 1432 1436'),
  referenceCurve('personaggi', 2, 'pubblicita-design', 2, 'M 1370 1420 C 1420 1300, 1450 1174, 1423 1040', 100),
  referenceCurve('personaggi', 0, 'prodotti', 2, 'M 1034 1318 C 827 1256, 661 1070, 609 864'),
  referenceCurve('personaggi', 2, 'tecnologia', 3, 'M 1283 1337 C 1415 1276, 1523 1125, 1578 958', -110),
  referenceCurve('personaggi', 4, 'personaggi', 3, 'M 1080 1510 C 1080 1430, 1060 1360, 1034 1318'),

  referenceCurve('iniziative-culturali', 0, 'iniziative-culturali', 1, 'M 2012 1260 C 2074 1278, 2122 1300, 2153 1324'),
  referenceCurve('iniziative-culturali', 1, 'attivita-sociali', 4, 'M 2182 1338 C 2248 1286, 2290 1224, 2291 1152'),
  referenceCurve('iniziative-culturali', 2, 'iniziative-culturali', 4, 'M 1988 1422 C 2042 1451, 2105 1486, 2146 1502'),
  referenceCurve('iniziative-culturali', 4, 'attivita-sociali', 3, 'M 2175 1510 C 2266 1447, 2348 1368, 2378 1262'),
  referenceCurve('iniziative-culturali', 0, 'pubblicita-design', 2, 'M 2012 1260 C 1820 1170, 1608 1025, 1423 797', 80),
  referenceCurve('iniziative-culturali', 1, 'lavoro', 1, 'M 2182 1338 C 2010 1403, 1862 1422, 1698 1399'),
  referenceCurve('iniziative-culturali', 2, 'iniziative-culturali', 0, 'M 1840 1510 C 1890 1470, 1940 1440, 1988 1422'),

  referenceCurve('lavoro', 0, 'lavoro', 1, 'M 1532 1448 C 1584 1421, 1631 1404, 1668 1399'),
  referenceCurve('lavoro', 1, 'architettura', 2, 'M 1697 1398 C 1739 1270, 1772 1133, 1762 1000', -100),
  referenceCurve('lavoro', 2, 'lavoro', 0, 'M 1467 1598 C 1480 1532, 1500 1484, 1532 1448'),
  referenceCurve('lavoro', 3, 'iniziative-culturali', 3, 'M 1629 1682 C 1651 1573, 1669 1484, 1697 1398'),
  referenceCurve('lavoro', 0, 'storia-aziendale', 3, 'M 1532 1448 C 1468 1239, 1417 1052, 1423 797', 70),
  referenceCurve('lavoro', 1, 'tecnologia', 4, 'M 1697 1398 C 1836 1218, 1900 963, 1937 389'),
  referenceCurve('lavoro', 4, 'lavoro', 1, 'M 1760 1605 C 1740 1530, 1720 1460, 1697 1398')
]

const FAMILY_BY_SLUG = new Map(FAMILIES.map((family) => [family.slug, family]))

function clusterFor(reference: ClusterReference) {
  return FAMILY_BY_SLUG.get(reference.slug)?.clusters[reference.index]
}

function parseReferencePath(referencePath: string) {
  const values = referencePath.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? []
  if (values.length < 8 || (values.length - 2) % 6 !== 0) return null

  const segments: CubicSegment[] = []
  for (let index = 2; index < values.length; index += 6) {
    segments.push({
      controlOne: { x: values[index], y: values[index + 1] },
      controlTwo: { x: values[index + 2], y: values[index + 3] },
      end: { x: values[index + 4], y: values[index + 5] }
    })
  }

  return {
    start: { x: values[0], y: values[1] },
    segments
  }
}

function connectedOrbitCurve(curve: OrbitCurve) {
  const from = clusterFor(curve.from)
  const to = clusterFor(curve.to)
  const parsed = parseReferencePath(curve.referencePath)

  if (!from || !to || !parsed) return ''

  const segments = parsed.segments.map((segment) => ({
    controlOne: { ...segment.controlOne },
    controlTwo: { ...segment.controlTwo },
    end: { ...segment.end }
  }))
  const first = segments[0]
  const last = segments[segments.length - 1]
  const sourceDelta = {
    x: from.x - parsed.start.x,
    y: from.y - parsed.start.y
  }

  first.controlOne.x += sourceDelta.x
  first.controlOne.y += sourceDelta.y
  first.controlTwo.x += sourceDelta.x * 0.28
  first.controlTwo.y += sourceDelta.y * 0.28

  if (curve.extensionBend === undefined) {
    const endDelta = {
      x: to.x - last.end.x,
      y: to.y - last.end.y
    }
    last.controlOne.x += endDelta.x * 0.28
    last.controlOne.y += endDelta.y * 0.28
    last.controlTwo.x += endDelta.x
    last.controlTwo.y += endDelta.y
    last.end = { x: to.x, y: to.y }
  } else {
    const deltaX = to.x - last.end.x
    const deltaY = to.y - last.end.y
    const distance = Math.hypot(deltaX, deltaY) || 1
    const tangentX = last.end.x - last.controlTwo.x
    const tangentY = last.end.y - last.controlTwo.y
    const tangentLength = Math.hypot(tangentX, tangentY) || 1
    const continuation = Math.min(Math.max(distance * 0.22, 80), 260)
    const normalX = -deltaY / distance
    const normalY = deltaX / distance

    segments.push({
      controlOne: {
        x: last.end.x + tangentX / tangentLength * continuation,
        y: last.end.y + tangentY / tangentLength * continuation
      },
      controlTwo: {
        x: last.end.x + deltaX * 0.72 + normalX * curve.extensionBend,
        y: last.end.y + deltaY * 0.72 + normalY * curve.extensionBend
      },
      end: { x: to.x, y: to.y }
    })
  }

  return [
    `M ${from.x} ${from.y}`,
    ...segments.map((segment) => [
      `C ${segment.controlOne.x.toFixed(1)} ${segment.controlOne.y.toFixed(1)}`,
      `${segment.controlTwo.x.toFixed(1)} ${segment.controlTwo.y.toFixed(1)}`,
      `${segment.end.x.toFixed(1)} ${segment.end.y.toFixed(1)}`
    ].join(' '))
  ].join(' ')
}

function familyOpacity(activeSlug: string | null | undefined, slug: ExploreConstellationSlug) {
  if (!activeSlug) return 1
  return activeSlug === slug ? 1 : 0.58
}

export function getExploreFamilyCenter(slug: string) {
  const family = FAMILIES.find((candidate) => candidate.slug === slug)
  if (!family) return { x: 1600, y: 900 }
  return family.clusters.reduce(
    (center, cluster) => ({
      x: center.x + cluster.x / family.clusters.length,
      y: center.y + cluster.y / family.clusters.length
    }),
    { x: 0, y: 0 }
  )
}

export function ExploreConstellation({
  activeSlug = null,
  reducedMotion = false,
  className = ''
}: ExploreConstellationProps) {
  return (
    <svg
      aria-hidden="true"
      className={`explore-constellation ${className}`.trim()}
      data-motion={reducedMotion ? 'off' : 'on'}
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 3200 1800"
      xmlns="http://www.w3.org/2000/svg"
    >
      {FAMILIES.map((family, familyIndex) => {
        const isActive = family.slug === activeSlug
        return (
          <g
            className={[
              'explore-constellation__family',
              `explore-constellation__family--${family.slug}`,
              isActive ? 'is-active' : ''
            ].filter(Boolean).join(' ')}
            data-active={isActive ? 'true' : 'false'}
            data-slug={family.slug}
            key={family.slug}
            style={{
              color: family.color,
              opacity: familyOpacity(activeSlug, family.slug),
              pointerEvents: 'none',
              transition: reducedMotion ? 'none' : 'opacity 420ms cubic-bezier(.22,1,.36,1)'
            } as CSSProperties}
          >
            <g
              className={`explore-constellation__curves explore-constellation__curves--${family.slug}`}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.58"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            >
              {ORBIT_CURVES
                .filter((curve) => curve.family === family.slug)
                .map((curve, curveIndex) => (
                <path
                  className={`explore-constellation__curve explore-constellation__curve--${family.slug}`}
                  d={connectedOrbitCurve(curve)}
                  data-from={`${curve.from.slug}-${curve.from.index + 1}`}
                  data-to={`${curve.to.slug}-${curve.to.index + 1}`}
                  key={`${family.slug}-curve-${curveIndex}`}
                  pathLength="1"
                />
                ))}
            </g>

            {family.clusters.map((cluster, clusterIndex) => (
              <g
                className={[
                  'explore-constellation__microcluster',
                  `explore-constellation__microcluster--${family.slug}`,
                  `explore-constellation__microcluster--${clusterIndex + 1}`
                ].join(' ')}
                data-cluster={`${family.slug}-${clusterIndex + 1}`}
                key={`${family.slug}-cluster-${clusterIndex}`}
                transform={`translate(${cluster.x} ${cluster.y}) rotate(${cluster.rotation ?? 0}) scale(${cluster.scale ?? 1})`}
              >
                <g className="explore-constellation__microcluster-dots">
                  {!reducedMotion && (
                    <animateTransform
                      attributeName="transform"
                      begin={`${-(familyIndex * 0.57 + clusterIndex * 0.83)}s`}
                      calcMode="spline"
                      dur={`${20 + ((familyIndex + clusterIndex) % 5) * 2}s`}
                      keySplines=".42 0 .58 1"
                      keyTimes="0;1"
                      repeatCount="indefinite"
                      type="rotate"
                      values={clusterIndex % 2 === 0 ? '0;360' : '0;-360'}
                    />
                  )}
                  {DOTS.map((dot, dotIndex) => (
                    <circle
                      className="explore-constellation__dot"
                      cx={dot.x}
                      cy={dot.y}
                      fill="#151515"
                      key={`${family.slug}-${clusterIndex}-dot-${dotIndex}`}
                      r="6.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </g>
              </g>
            ))}
          </g>
        )
      })}
    </svg>
  )
}
