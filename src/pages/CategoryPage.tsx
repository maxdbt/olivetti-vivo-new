import type { CSSProperties, MouseEvent } from 'react'
import { ArchiveNetwork } from '../components/ArchiveNetwork'
import { CategoryConstellation } from '../components/CategoryConstellation'
import { getCategory, getQuestion } from '../data/content'
import type { Locale } from '../data/types'
import { copyFor } from '../data/ui'

interface CategoryPageProps {
  slug: string
  locale: Locale
  reducedMotion: boolean
  transitionQuestionId?: string
  onQuestion: (id: string) => void
  onExplore: () => void
}

const questionPlacements = [
  { x: 42.2, y: 11.8 },
  { x: 67.2, y: 29.2 },
  { x: 25.2, y: 48.2 },
  { x: 39.2, y: 87.8 },
  { x: 65.2, y: 76.2 }
]

export function CategoryPage({
  slug,
  locale,
  reducedMotion,
  transitionQuestionId,
  onQuestion,
  onExplore
}: CategoryPageProps) {
  const category = getCategory(slug)
  const c = copyFor(locale)

  if (!category) return null

  const openQuestion = (event: MouseEvent<HTMLButtonElement>, id: string) => {
    event.currentTarget
      .closest('.category-question-screen')
      ?.querySelectorAll<HTMLElement>('[data-question-anchor]')
      .forEach((element) => element.removeAttribute('data-question-selected'))
    event.currentTarget.dataset.questionSelected = 'true'
    onQuestion(id)
  }

  if (category.status === 'preview') {
    return (
      <section
        className="screen category-preview"
        aria-labelledby="category-title"
        data-motion={reducedMotion ? 'off' : 'on'}
        style={{ '--accent': category.color } as CSSProperties}
      >
        <ArchiveNetwork accent={category.color} variant="accent" />
        <div className="category-preview__cluster" aria-hidden="true">
          <span>{category.shortTitle[locale]}</span>
          {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
        </div>
        <div className="category-preview__content">
          <p className="eyebrow">{c.preview}</p>
          <h1 id="category-title" tabIndex={-1}>{category.title[locale]}</h1>
          <p className="category-preview__lead">{category.description[locale]}</p>
          <div className="preview-question">
            <span>{locale === 'it' ? 'Domanda guida' : 'Pregunta guía'}</span>
            <strong>{category.previewQuestion[locale]}</strong>
          </div>
          <h2>{c.previewTitle}</h2>
          <p>{c.previewBody}</p>
          <button className="secondary-button" type="button" onClick={onExplore}>
            <span aria-hidden="true">←</span> {c.backToSphere}
          </button>
        </div>
      </section>
    )
  }

  const categoryQuestions = category.questionIds.map((id) => getQuestion(id)).filter(Boolean)
  const visibleQuestions = Array.from(
    { length: 5 },
    (_, index) => categoryQuestions[index === 0 ? 0 : Math.min(1, categoryQuestions.length - 1)]
  )
  const transitionQuestionIndex = visibleQuestions.findIndex((question) => question?.id === transitionQuestionId)

  return (
    <section
      className="screen category-question-screen"
      aria-labelledby="category-title"
      data-motion={reducedMotion ? 'off' : 'on'}
      style={{ '--accent': category.color } as CSSProperties}
    >
      <CategoryConstellation accent={category.color} />
      <header className="category-question__focus">
        <h1 id="category-title" tabIndex={-1}>{category.title[locale]}</h1>
        <h2 className="sr-only">{c.chooseQuestion}</h2>
        <p className="sr-only">{category.description[locale]}</p>
        <span className="sr-only">{c.questionCount}</span>
      </header>

      <div className="question-cluster-field" role="list">
        {visibleQuestions.map((question, index) => {
          if (!question) return null
          const placement = questionPlacements[index % questionPlacements.length]
          return (
            <div
              className={`question-cluster question-cluster--${index + 1}`}
              key={`${question.id}-${index}`}
              role="listitem"
              style={{
                '--cluster-x': `${placement.x}%`,
                '--cluster-y': `${placement.y}%`,
                '--cluster-index': index
              } as CSSProperties}
            >
              <button
                type="button"
                data-question-anchor
                data-question-selected={index === transitionQuestionIndex ? 'true' : undefined}
                onClick={(event) => openQuestion(event, question.id)}
                aria-label={question.prompt[locale]}
              >
                <span className="question-cluster__satellites" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, satellite) => <i key={satellite} />)}
                </span>
                <strong>
                  {locale === 'it'
                    ? 'Domanda lunga circa tre righe di testo?'
                    : '¿Pregunta larga de unas tres líneas de texto?'}
                </strong>
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
