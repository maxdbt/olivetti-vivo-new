import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { categories, questions, stories } from './content'

describe('content graph', () => {
  it('contains the six macro-categories and one complete vertical slice', () => {
    expect(categories).toHaveLength(9)
    const complete = categories.filter((category) => category.status === 'complete')
    expect(complete).toHaveLength(1)
    expect(complete[0].slug).toBe('architettura')
    expect(complete[0].questionIds).toHaveLength(2)
  })

  it('connects both questions to six valid stories', () => {
    const storyIds = new Set(stories.map((story) => story.id))
    for (const question of questions) {
      expect(question.storyIds).toHaveLength(6)
      expect(new Set(question.storyIds).size).toBe(6)
      question.storyIds.forEach((id) => expect(storyIds.has(id), `missing story ${id}`).toBe(true))
    }
  })

  it('has complete bilingual copy, licensed sources and local media', () => {
    for (const story of stories) {
      expect(story.title.it.length).toBeGreaterThan(4)
      expect(story.title.es.length).toBeGreaterThan(4)
      expect(story.paragraphs.it).toHaveLength(2)
      expect(story.paragraphs.es).toHaveLength(2)
      expect(story.rightsStatus).toBe('licensed-demo')
      expect(story.sourceUrl).toMatch(/^https:\/\/www\.storiaolivetti\.it\//)

      const media = [story.hero, ...(story.gallery ?? [])]
      media.forEach((asset) => {
        const path = join(process.cwd(), 'public', asset.replace(/^\//, ''))
        expect(existsSync(path), `missing local asset ${asset}`).toBe(true)
      })
    }
  })

  it('has no dangling related-story relations', () => {
    const storyIds = new Set(stories.map((story) => story.id))
    stories.forEach((story) => story.relatedStoryIds.forEach((id) => expect(storyIds.has(id)).toBe(true)))
  })
})
