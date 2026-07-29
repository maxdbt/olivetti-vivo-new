import type { CSSProperties } from 'react'
import { StoryCard } from '../components/StoryCard'
import { getQuestion, getStory } from '../data/content'
import type { Locale } from '../data/types'
import { copyFor } from '../data/ui'

interface QuestionPageProps {
  id: string
  locale: Locale
  reducedMotion: boolean
  transitionStoryId?: string
  onStory: (id: string) => void
  onCategory: () => void
}

export function QuestionPage({
  id,
  locale,
  reducedMotion,
  transitionStoryId,
  onStory,
  onCategory
}: QuestionPageProps) {
  const question = getQuestion(id)
  const c = copyFor(locale)
  if (!question) return null
  const questionStories = question.storyIds.map((storyId) => getStory(storyId)).filter(Boolean)

  return (
    <section
      className="screen stories-screen"
      aria-labelledby="stories-title"
      data-motion={reducedMotion ? 'off' : 'on'}
      style={{ '--accent': '#f20574' } as CSSProperties}
    >
      <header className="stories-focus">
        <h1 id="stories-title" tabIndex={-1}>{question.prompt[locale]}</h1>
        <p className="sr-only">{question.introduction[locale]}</p>
        <span className="sr-only">{c.storyCount}</span>
        <button className="stories-focus__category" type="button" onClick={onCategory}>
          {locale === 'it' ? 'Architettura' : 'Arquitectura'}
        </button>
      </header>

      <div className="story-constellation" role="list">
        {questionStories.map((story, index) => story && (
          <StoryCard
            key={story.id}
            story={story}
            locale={locale}
            index={index}
            transitionTarget={story.id === transitionStoryId}
            onOpen={() => onStory(story.id)}
          />
        ))}
      </div>
    </section>
  )
}
