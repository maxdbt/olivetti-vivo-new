import { useEffect, useMemo, useState } from 'react'
import type { Locale, Story } from '../data/types'
import { copyFor } from '../data/ui'

interface MediaBlockProps {
  story: Story
  locale: Locale
  reducedMotion: boolean
  onPlayingChange: (playing: boolean) => void
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

function Gallery({ story, locale }: Pick<MediaBlockProps, 'story' | 'locale'>) {
  const [index, setIndex] = useState(0)
  const images = story.gallery ?? [story.hero]
  const c = copyFor(locale)

  const move = (direction: number) => {
    setIndex((current) => (current + direction + images.length) % images.length)
  }

  return (
    <section className="gallery-block" aria-roledescription="carousel" aria-label={story.title[locale]}>
      <div className="gallery-block__stage">
        <img src={images[index]} alt={`${story.title[locale]} — ${c.imageOf.replace('{current}', String(index + 1)).replace('{total}', String(images.length))}`} />
        <button className="gallery-arrow gallery-arrow--previous" type="button" onClick={() => move(-1)} aria-label={c.previousImage}>←</button>
        <button className="gallery-arrow gallery-arrow--next" type="button" onClick={() => move(1)} aria-label={c.nextImage}>→</button>
        <div className="gallery-count" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </div>
      </div>
      <div className="gallery-thumbnails" role="tablist" aria-label={c.gallery}>
        {images.map((image, imageIndex) => (
          <button
            key={image}
            type="button"
            role="tab"
            aria-selected={imageIndex === index}
            onClick={() => setIndex(imageIndex)}
          >
            <img src={image} alt="" />
          </button>
        ))}
      </div>
    </section>
  )
}

function Timeline({ story, locale }: Pick<MediaBlockProps, 'story' | 'locale'>) {
  const [active, setActive] = useState(0)
  const entries = story.timeline ?? []

  return (
    <section className="timeline-block" aria-label={copyFor(locale).timeline}>
      <div className="timeline-block__image">
        <img src={story.hero} alt={story.title[locale]} />
        <span className="timeline-block__year">{entries[active]?.year}</span>
      </div>
      <div className="timeline-track" role="tablist">
        {entries.map((entry, index) => (
          <button
            key={entry.year}
            type="button"
            role="tab"
            aria-selected={active === index}
            className={active === index ? 'is-active' : ''}
            onClick={() => setActive(index)}
          >
            <span>{entry.year}</span>
          </button>
        ))}
      </div>
      {entries[active] && (
        <div className="timeline-copy" aria-live="polite">
          <p className="eyebrow">{entries[active].year}</p>
          <h3>{entries[active].title[locale]}</h3>
          <p>{entries[active].text[locale]}</p>
        </div>
      )}
    </section>
  )
}

function useSimulatedPlayback(total: number, onPlayingChange: (playing: boolean) => void) {
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    onPlayingChange(playing)
    if (!playing) return
    const timer = window.setInterval(() => {
      setElapsed((current) => {
        if (current >= total - 0.25) {
          setPlaying(false)
          return 0
        }
        return current + 0.25
      })
    }, 250)
    return () => window.clearInterval(timer)
  }, [onPlayingChange, playing, total])

  useEffect(() => () => onPlayingChange(false), [onPlayingChange])

  return { playing, setPlaying, elapsed, setElapsed }
}

function VideoSpecimen({ story, locale, reducedMotion, onPlayingChange }: MediaBlockProps) {
  const c = copyFor(locale)
  const total = 24
  const { playing, setPlaying, elapsed, setElapsed } = useSimulatedPlayback(total, onPlayingChange)
  const frames = story.gallery ?? [story.hero]
  const frameIndex = reducedMotion ? 0 : Math.min(frames.length - 1, Math.floor((elapsed / total) * frames.length))
  const progress = (elapsed / total) * 100

  return (
    <section className="media-player video-specimen" aria-label={c.video}>
      <div className="video-specimen__frame">
        {frames.map((frame, index) => (
          <img key={frame} src={frame} alt={index === frameIndex ? story.title[locale] : ''} className={index === frameIndex ? 'is-active' : ''} />
        ))}
        <div className="video-specimen__shade" />
        <p className="video-specimen__caption">{story.transcript?.[locale]}</p>
        {!playing && (
          <button type="button" className="media-play media-play--center" onClick={() => setPlaying(true)} aria-label={c.play}>▶</button>
        )}
      </div>
      <div className="media-controls">
        <button type="button" className="media-play" onClick={() => setPlaying((current) => !current)}>{playing ? 'Ⅱ' : '▶'}<span className="sr-only">{playing ? c.pause : c.play}</span></button>
        <input
          type="range"
          min="0"
          max={total}
          step="0.25"
          value={elapsed}
          onChange={(event) => setElapsed(Number(event.target.value))}
          aria-label={locale === 'it' ? 'Avanzamento video' : 'Progreso del vídeo'}
          style={{ '--progress': `${progress}%` } as React.CSSProperties}
        />
        <span>{formatTime(elapsed)} / {formatTime(total)}</span>
      </div>
      <p className="media-demo-note">{c.mediaDemo}</p>
    </section>
  )
}

function AudioSpecimen({ story, locale, onPlayingChange }: MediaBlockProps) {
  const c = copyFor(locale)
  const total = 30
  const { playing, setPlaying, elapsed, setElapsed } = useSimulatedPlayback(total, onPlayingChange)
  const [showTranscript, setShowTranscript] = useState(false)
  const progress = (elapsed / total) * 100
  const bars = useMemo(() => Array.from({ length: 72 }, (_, index) => 14 + Math.abs(Math.sin(index * 1.73)) * 70), [])

  return (
    <section className="media-player audio-specimen" aria-label={c.audio}>
      <div className="audio-specimen__top">
        <img src={story.hero} alt={story.title[locale]} />
        <div>
          <p className="eyebrow">{story.eyebrow[locale]}</p>
          <h3>{story.title[locale]}</h3>
          <p>{c.mediaDemo}</p>
        </div>
      </div>
      <div className="waveform" aria-hidden="true">
        {bars.map((height, index) => (
          <span key={index} className={(index / bars.length) * 100 <= progress ? 'is-past' : ''} style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className="media-controls">
        <button type="button" className="media-play" onClick={() => setPlaying((current) => !current)}>{playing ? 'Ⅱ' : '▶'}<span className="sr-only">{playing ? c.pause : c.play}</span></button>
        <input
          type="range"
          min="0"
          max={total}
          step="0.25"
          value={elapsed}
          onChange={(event) => setElapsed(Number(event.target.value))}
          aria-label={locale === 'it' ? 'Avanzamento audio' : 'Progreso del audio'}
          style={{ '--progress': `${progress}%` } as React.CSSProperties}
        />
        <span>{formatTime(elapsed)} / {formatTime(total)}</span>
      </div>
      <button className="text-button" type="button" onClick={() => setShowTranscript((current) => !current)} aria-expanded={showTranscript}>
        {showTranscript ? c.hideTranscript : c.showTranscript}
      </button>
      {showTranscript && <div className="transcript"><h3>{c.transcript}</h3><p>{story.transcript?.[locale]}</p></div>}
    </section>
  )
}

export function MediaBlock(props: MediaBlockProps) {
  const { story, locale } = props

  if (story.format === 'gallery') return <Gallery story={story} locale={locale} />
  if (story.format === 'timeline') return <Timeline story={story} locale={locale} />
  if (story.format === 'video') return <VideoSpecimen {...props} />
  if (story.format === 'audio') return <AudioSpecimen {...props} />

  return (
    <figure className={`single-image single-image--${story.format}`}>
      <img src={story.hero} alt={story.title[locale]} />
      <figcaption>{story.eyebrow[locale]}</figcaption>
    </figure>
  )
}
