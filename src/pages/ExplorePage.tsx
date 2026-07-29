import { useState, type CSSProperties, type MouseEvent } from 'react'
import { ExploreConstellation, getExploreFamilyCenter } from '../components/ExploreConstellation'
import { categories } from '../data/content'
import type { Locale } from '../data/types'
import { copyFor } from '../data/ui'

interface ExplorePageProps {
  locale: Locale
  reducedMotion: boolean
  onCategory: (slug: string) => void
}

export function ExplorePage({ locale, reducedMotion, onCategory }: ExplorePageProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const c = copyFor(locale)

  const openCategory = (event: MouseEvent<HTMLButtonElement>, slug: string) => {
    event.currentTarget
      .closest('.explore-screen')
      ?.querySelectorAll<HTMLElement>('[data-category-anchor]')
      .forEach((element) => element.style.removeProperty('view-transition-name'))
    event.currentTarget.style.setProperty('view-transition-name', 'category-anchor')
    setActiveSlug(slug)
    onCategory(slug)
  }

  return (
    <section
      className="screen explore-screen"
      aria-labelledby="explore-title"
      data-motion={reducedMotion ? 'off' : 'on'}
    >
      <ExploreConstellation activeSlug={activeSlug} reducedMotion={reducedMotion} />
      <div className="explore-center">
        <div className="explore-center__orb" aria-hidden="true" />
        <h1 id="explore-title" tabIndex={-1}>{c.choosePerspective}</h1>
        <p className="sr-only">{c.chooseCategoryHint}</p>
      </div>

      <div
        className="category-orbit"
        role="list"
        aria-label={locale === 'it' ? 'Categorie' : 'Categorías'}
        onPointerLeave={() => setActiveSlug(null)}
      >
        {categories.map((category) => {
          const familyCenter = getExploreFamilyCenter(category.slug)
          return (
            <div
              className={`category-node category-node--${category.slug} ${activeSlug === category.slug ? 'is-active' : ''}`}
              key={category.slug}
              role="listitem"
              style={{
                '--node-x': `${familyCenter.x / 32}%`,
                '--node-y': `${familyCenter.y / 18}%`,
                '--node-color': category.color
              } as CSSProperties}
            >
              <button
                type="button"
                data-category-anchor
                style={{
                  viewTransitionName: activeSlug === category.slug ? 'category-anchor' : 'none'
                } as CSSProperties}
                onPointerEnter={() => setActiveSlug(category.slug)}
                onFocus={() => setActiveSlug(category.slug)}
                onClick={(event) => openCategory(event, category.slug)}
                aria-describedby={`category-status-${category.slug}`}
              >
                <span className="category-node__orb" aria-hidden="true" />
                <span className="category-node__label">{category.title[locale]}</span>
              </button>
              <span id={`category-status-${category.slug}`} className="sr-only">
                {category.status === 'complete' ? c.complete : c.preview}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
