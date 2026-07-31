export type Locale = 'it' | 'es'

export type LocalizedText = Record<Locale, string>

export type StoryFormat = 'gallery' | 'image' | 'video' | 'audio' | 'timeline' | 'text'

export interface Category {
  slug: string
  title: LocalizedText
  shortTitle: LocalizedText
  description: LocalizedText
  previewQuestion: LocalizedText
  color: string
  legacyThemes: LocalizedText
  status: 'complete' | 'preview'
  questionIds: string[]
  position: { x: number; y: number }
}

export interface Question {
  id: string
  categorySlug: string
  prompt: LocalizedText
  introduction: LocalizedText
  storyIds: string[]
}

export interface TimelineEntry {
  year: string
  title: LocalizedText
  text: LocalizedText
}

export interface ImageCaption {
  title: LocalizedText
  description: LocalizedText
}

export interface Story {
  id: string
  categorySlugs: string[]
  title: LocalizedText
  eyebrow: LocalizedText
  abstract: LocalizedText
  quote: LocalizedText
  paragraphs: Record<Locale, string[]>
  duration: number
  format: StoryFormat
  hero: string
  gallery?: string[]
  imageCaptions?: ImageCaption[]
  transcript?: LocalizedText
  timeline?: TimelineEntry[]
  credit: LocalizedText
  sourceUrl: string
  sourceTitle: LocalizedText
  rightsStatus: 'licensed-demo'
  relatedStoryIds: string[]
}

export interface FollowUp {
  id: string
  categorySlug: string
  prompt: LocalizedText
  target: { kind: 'question' | 'category'; id: string }
}
