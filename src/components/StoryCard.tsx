import type { CSSProperties, MouseEvent } from 'react'
import { getCategory } from '../data/content'
import type { Locale, Story } from '../data/types'
import { copyFor } from '../data/ui'

interface StoryCardProps {
  story: Story
  locale: Locale
  index: number
  transitionTarget?: boolean
  onOpen: () => void
}

const petalAngles = [210, 270, 330, 30, 90, 150]
const petalOrbitRadius = 22
const placements = petalAngles.map((angle) => {
  const radians = angle * Math.PI / 180
  return {
    angle,
    x: Math.cos(radians) * petalOrbitRadius,
    y: Math.sin(radians) * petalOrbitRadius
  }
})

export function StoryCard({ story, locale, index, transitionTarget = false, onOpen }: StoryCardProps) {
  const c = copyFor(locale)
  const placement = placements[index % placements.length]
  const crossCategory = story.categorySlugs
    .map((slug) => getCategory(slug))
    .find((category) => category?.slug !== 'architettura')

  const openStory = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget
      .closest('.stories-screen')
      ?.querySelectorAll<HTMLElement>('[data-story-anchor]')
      .forEach((element) => element.style.removeProperty('view-transition-name'))
    event.currentTarget
      .querySelector<HTMLElement>('[data-story-anchor]')
      ?.style.setProperty('view-transition-name', 'story-anchor')
    onOpen()
  }

  return (
    <article
      className={`story-card story-card--${index + 1}`}
      style={{
        '--story-x': `calc(50% + ${placement.x.toFixed(3)}vmin)`,
        '--story-y': `calc(51.8% + ${placement.y.toFixed(3)}vmin)`,
        '--story-width': 'clamp(300px, 43vmin, 720px)',
        '--story-height': 'clamp(96px, 13vmin, 220px)',
        '--story-angle': `${placement.angle}deg`,
        '--story-counter-angle': `${-placement.angle}deg`,
        '--story-image-width': 'var(--story-width)',
        '--story-image-height': placement.angle % 180 === 0 ? 'var(--story-height)' : 'var(--story-width)',
        '--story-label-x': '72%',
        '--story-label-y': '50%',
        '--story-clip': 'ellipse(50% 50% at 50% 50%)',
        '--story-delay': `${index * 80}ms`
      } as CSSProperties}
      role="listitem"
    >
      <button type="button" onClick={openStory} aria-label={`${c.openStory}: ${story.title[locale]}`}>
        <span className="story-card__image" aria-hidden="true">
          <img src={story.hero} alt="" />
          <span className="story-card__wash" />
        </span>
        <span
          className="story-card__label"
          data-story-anchor
          style={{ viewTransitionName: transitionTarget ? 'story-anchor' : 'none' } as CSSProperties}
        >
          <small>{story.eyebrow[locale]}</small>
          <strong>{story.title[locale]}</strong>
          <em>{c[story.format]}</em>
        </span>
        {crossCategory && (
          <span className="story-card__connection" style={{ color: crossCategory.color }}>
            {crossCategory.shortTitle[locale]}
          </span>
        )}
        <span className="sr-only">{story.abstract[locale]}</span>
      </button>
    </article>
  )
}
