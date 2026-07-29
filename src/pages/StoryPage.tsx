import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent
} from 'react'
import { MediaBlock } from '../components/MediaBlock'
import { followUps, getCategory, getQuestion, getStory } from '../data/content'
import type { Locale } from '../data/types'
import { copyFor } from '../data/ui'

const MAX_ORBIT_PROGRESS = 206
const FOLLOW_UP_ANGLES = [-94, -122, -150]

function clamp(value: number, minimum: number, maximum: number) {
  return Math.max(minimum, Math.min(maximum, value))
}

type OrbitItemKind = 'card' | 'node'

function orbitPlacement(
  angle: number,
  progress: number,
  revealStart = 0,
  kind: OrbitItemKind = 'card',
  verticalOffset = 0
) {
  const effectiveAngle = angle + progress
  const radians = (effectiveAngle * Math.PI) / 180
  const x = 45 + 62 * Math.cos(radians)
  const centerY = -10 + 62 * Math.sin(radians)
  const y = kind === 'node'
    ? centerY
    : -6 + 50 * Math.sin(radians) + verticalOffset
  const horizontalVisibility = Math.min(
    clamp((x + 10) / 12, 0, 1),
    clamp((110 - x) / 12, 0, 1)
  )
  const verticalVisibility = clamp((y + 16) / 16, 0, 1)
  const revealVisibility = revealStart > 0
    ? clamp((progress - revealStart) / 18, 0, 1)
    : 1
  const opacity = horizontalVisibility * verticalVisibility * revealVisibility
  const depth = clamp((centerY + 10) / 62, 0, 1)
  const captionOpacity = kind === 'card'
    ? clamp((16 - Math.abs(effectiveAngle - 90)) / 8, 0, 1)
    : 1

  return {
    visible: opacity > 0.24,
    captionVisible: opacity * captionOpacity > 0.4,
    captionOpacity,
    style: {
      '--orbit-scale': 0.78 + depth * 0.22,
      '--caption-opacity': captionOpacity,
      '--caption-shift': `${(1 - captionOpacity) * 10}px`,
      left: `${x}%`,
      top: `${y}%`,
      opacity,
      pointerEvents: opacity > 0.24 ? 'auto' : 'none',
      zIndex: Math.round(10 + depth * 20)
    } as CSSProperties
  }
}

interface StoryPageProps {
  id: string
  locale: Locale
  questionId: string
  reducedMotion: boolean
  onCategory: (slug: string) => void
  onQuestion: (id: string) => void
  onPlayingChange: (playing: boolean) => void
}

export function StoryPage({
  id,
  locale,
  questionId,
  reducedMotion,
  onCategory,
  onQuestion,
  onPlayingChange
}: StoryPageProps) {
  const story = getStory(id)
  const question = getQuestion(questionId)
  const [orbitProgress, setOrbitProgress] = useState(0)
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ pointerId: number; startX: number; startProgress: number } | null>(null)
  const c = copyFor(locale)

  useEffect(() => {
    setOrbitProgress(0)
    setDragging(false)
    drag.current = null
    onPlayingChange(false)
  }, [id, onPlayingChange])

  if (!story) return null

  const images = story.gallery ?? [story.hero]
  const imageAt = (index: number) => images[index] ?? images[0] ?? story.hero
  const storyNodeTitle = story.title[locale].split(':')[0]
  const hasRichMedia = ['audio', 'video', 'timeline', 'gallery'].includes(story.format)
  const [firstParagraph, ...remainingParagraphs] = story.paragraphs[locale]
  const setProgress = (next: number) => setOrbitProgress(clamp(next, 0, MAX_ORBIT_PROGRESS))
  const moveProgress = (delta: number) => {
    setOrbitProgress((current) => clamp(current + delta, 0, MAX_ORBIT_PROGRESS))
  }

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    if (target.closest('button, input, a')) return
    const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
    if (!delta) return
    event.preventDefault()
    moveProgress(delta * 0.1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    moveProgress(event.key === 'ArrowRight' ? 30 : -30)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    if (target.closest('button, input, a')) return
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startProgress: orbitProgress
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || drag.current.pointerId !== event.pointerId) return
    setProgress(drag.current.startProgress + (drag.current.startX - event.clientX) * 0.16)
  }

  const finishPointerGesture = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || drag.current.pointerId !== event.pointerId) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    drag.current = null
    setDragging(false)
  }

  const primaryPlacement = orbitPlacement(82, orbitProgress)
  const quotePlacement = orbitPlacement(58, orbitProgress)
  const copyPlacement = orbitPlacement(22, orbitProgress, 25)
  const detailPlacement = orbitPlacement(-14, orbitProgress, 55)
  const sourcePlacement = orbitPlacement(-56, orbitProgress, 90)

  return (
    <section
      className="screen story-screen story-orbit-screen"
      aria-labelledby="story-title"
      data-motion={reducedMotion ? 'off' : 'on'}
      data-dragging={dragging ? 'true' : 'false'}
      style={{ '--accent': '#f20574' } as CSSProperties}
    >
      <div
        className="story-journey story-orbit-journey"
        role="region"
        aria-label={story.title[locale]}
        tabIndex={0}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerGesture}
        onPointerCancel={finishPointerGesture}
      >
        <div className="story-orbit-scene">
          <div className="story-orbit__ellipse" aria-hidden="true" />

          <div className="story-world__question story-orbit__question">
            <strong>{question?.prompt[locale]}</strong>
            <span aria-hidden="true"><i /><i /><i /><i /></span>
          </div>

          <div className="story-world__story-node story-orbit__story-node">
            <small>{story.eyebrow[locale]}</small>
            <strong>{storyNodeTitle}</strong>
          </div>

          <figure
            className="story-orbit-item story-orbit-card story-orbit-item--image story-orbit-item--lead"
            style={orbitPlacement(132, orbitProgress, 0, 'card', -18).style}
          >
            <div className="story-orbit-card__media">
              <img src={imageAt(0)} alt="" />
            </div>
          </figure>

          <figure
            className="story-orbit-item story-orbit-card story-orbit-item--image story-orbit-item--support"
            style={orbitPlacement(108, orbitProgress, 0, 'card', -8).style}
          >
            <div className="story-orbit-card__media">
              <img src={imageAt(1)} alt="" />
            </div>
          </figure>

          <figure
            className="story-orbit-item story-orbit-card story-orbit-item--image story-orbit-item--primary"
            style={primaryPlacement.style}
          >
            <div className="story-orbit-card__media">
              <img src={imageAt(2)} alt="" />
            </div>
            <figcaption className="story-orbit-card__caption">
              <p className="eyebrow">{story.eyebrow[locale]}</p>
              <h1 id="story-title" tabIndex={-1}>{story.title[locale]}</h1>
              <p>{story.abstract[locale]}</p>
              <div className="journey-meta">
                <span>{c[story.format]}</span>
                <span>{Math.max(1, Math.round(story.duration / 60))} {c.minutes}</span>
              </div>
            </figcaption>
          </figure>

          <figure
            className="story-orbit-item story-orbit-card story-orbit-item--image story-orbit-item--quote"
            style={quotePlacement.style}
          >
            <div className="story-orbit-card__media">
              <img src={imageAt(3)} alt="" />
            </div>
            <figcaption className="story-orbit-card__caption">
              <p className="eyebrow">{story.eyebrow[locale]}</p>
              <blockquote>{story.quote[locale]}</blockquote>
            </figcaption>
          </figure>

          <figure
            className={`story-orbit-item story-orbit-card story-orbit-card--body story-orbit-item--image${hasRichMedia ? ' story-orbit-card--body-rich' : ''}`}
            style={copyPlacement.style}
          >
            <div className="story-orbit-card__media">
              <img src={imageAt(0)} alt="" />
            </div>
            <figcaption className="story-orbit-card__caption story-orbit-card__caption--body">
              {(hasRichMedia ? story.paragraphs[locale] : [firstParagraph]).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </figcaption>
          </figure>

          {hasRichMedia && (
            <section
              className="story-orbit-item story-orbit-card story-orbit-card--media story-orbit-item--media"
              aria-label={c[story.format]}
              style={{
                ...detailPlacement.style,
                pointerEvents: detailPlacement.captionVisible ? 'auto' : 'none'
              }}
            >
              <div className="story-orbit-card__media">
                <MediaBlock
                  story={story}
                  locale={locale}
                  reducedMotion={reducedMotion}
                  onPlayingChange={onPlayingChange}
                />
              </div>
            </section>
          )}

          {!hasRichMedia && (
            <figure
              className="story-orbit-item story-orbit-card story-orbit-card--body story-orbit-item--image"
              style={detailPlacement.style}
            >
              <div className="story-orbit-card__media">
                <img src={imageAt(1)} alt="" />
              </div>
              <figcaption className="story-orbit-card__caption story-orbit-card__caption--body">
                {remainingParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </figcaption>
            </figure>
          )}

          <aside
            className="story-orbit-item story-orbit-card story-orbit-card--source story-orbit-item--source"
            style={{
              ...sourcePlacement.style,
              pointerEvents: sourcePlacement.captionVisible ? 'auto' : 'none'
            }}
          >
            <div className="story-orbit-card__media">
              <img src={imageAt(2)} alt="" />
            </div>
            <div className="story-orbit-card__caption">
              <p className="eyebrow">{c.rightsDemo}</p>
              <h2>{story.sourceTitle[locale]}</h2>
              <p>{story.credit[locale]}</p>
              <a
                href={story.sourceUrl}
                target="_blank"
                rel="noreferrer"
                tabIndex={sourcePlacement.captionVisible ? 0 : -1}
              >
                {locale === 'it' ? 'Apri la fonte' : 'Abrir la fuente'}
              </a>
            </div>
          </aside>

          <div className="story-orbit__connections" aria-label={c.continueExplore}>
            {followUps.map((followUp, index) => {
              const category = getCategory(followUp.categorySlug)
              const placement = orbitPlacement(FOLLOW_UP_ANGLES[index], orbitProgress, 105, 'node')
              return (
                <button
                  type="button"
                  key={followUp.id}
                  className={`story-orbit-item story-orbit-follow-up story-orbit-follow-up--${index + 1}`}
                  style={{
                    ...placement.style,
                    '--follow-color': category?.color
                  } as CSSProperties}
                  tabIndex={placement.visible ? 0 : -1}
                  onClick={() => followUp.target.kind === 'question'
                    ? onQuestion(followUp.target.id)
                    : onCategory(followUp.target.id)}
                >
                  <span className="story-orbit-follow-up__satellites" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, satellite) => <i key={satellite} />)}
                  </span>
                  <small>{category?.shortTitle[locale]}</small>
                  <strong>{followUp.prompt[locale]}</strong>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
