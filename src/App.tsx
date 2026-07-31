import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Header } from './components/Header'
import { IdleWarning } from './components/IdleWarning'
import { Starfield } from './components/Starfield'
import { getCategory, getQuestion, getStory } from './data/content'
import type { Locale } from './data/types'
import { copyFor } from './data/ui'
import { useHashRoute, type Route } from './hooks/useHashRoute'
import { useIdleReset } from './hooks/useIdleReset'
import { useMediaQuery } from './hooks/useMediaQuery'
import { AttractPage } from './pages/AttractPage'
import { CategoryPage } from './pages/CategoryPage'
import { ExplorePage } from './pages/ExplorePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { QuestionPage } from './pages/QuestionPage'
import { StoryPage } from './pages/StoryPage'

const DEFAULT_QUESTION = 'costruisce-luoghi'
const DEFAULT_CATEGORY = 'architettura'

type TransitionKind = 'projection' | 'category-zoom' | 'question-bloom' | 'story-open' | 'spatial'

interface RouteTransition {
  finished: Promise<void>
  skipTransition?: () => void
}

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => RouteTransition
}

const routeDepth: Record<Route['name'], number> = {
  attract: 0,
  explore: 1,
  category: 2,
  question: 3,
  story: 4,
  'not-found': 0
}

function transitionFor(from: Route, to: Route): TransitionKind {
  const pair = `${from.name}:${to.name}`
  if (pair === 'attract:explore' || pair === 'explore:attract') return 'projection'
  if (pair === 'explore:category' || pair === 'category:explore') return 'category-zoom'
  if (pair === 'category:question' || pair === 'question:category') return 'question-bloom'
  if (pair === 'question:story' || pair === 'story:question') return 'story-open'
  return 'spatial'
}

function validRoute(route: Route): Route {
  if (route.name === 'category' && !getCategory(route.slug)) return { name: 'not-found' }
  if (route.name === 'question' && !getQuestion(route.id)) return { name: 'not-found' }
  if (route.name === 'story' && !getStory(route.id)) return { name: 'not-found' }
  return route
}

export default function App() {
  const { route: rawRoute, navigate: navigateRoute } = useHashRoute()
  const route = validRoute(rawRoute)
  const systemReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [locale, setLocale] = useState<Locale>(() => (localStorage.getItem('olivetti-locale') === 'es' ? 'es' : 'it'))
  const [motionOverride, setMotionOverride] = useState<'reduce' | 'full' | null>(() => {
    const saved = localStorage.getItem('olivetti-motion')
    // Default: nessun override -> segue prefers-reduced-motion del sistema
    // (animazioni attive salvo che l'utente/OS chieda di ridurle).
    return saved === 'reduce' || saved === 'full' ? saved : null
  })
  const [mediaPlaying, setMediaPlaying] = useState(false)
  const [lastQuestion, setLastQuestion] = useState(() => sessionStorage.getItem('olivetti-last-question') || DEFAULT_QUESTION)
  const [lastCategory, setLastCategory] = useState(() => {
    const saved = sessionStorage.getItem('olivetti-last-category')
    if (saved) return saved
    if (rawRoute.name === 'category') return rawRoute.slug
    if (rawRoute.name === 'question') return getQuestion(rawRoute.id)?.categorySlug ?? DEFAULT_CATEGORY
    if (rawRoute.name === 'story') return getStory(rawRoute.id)?.categorySlugs[0] ?? DEFAULT_CATEGORY
    return DEFAULT_CATEGORY
  })
  const [lastStory, setLastStory] = useState(() => (
    sessionStorage.getItem('olivetti-last-story')
    || (rawRoute.name === 'story' ? rawRoute.id : '')
  ))
  const activeTransition = useRef<RouteTransition | null>(null)
  const transitionSequence = useRef(0)
  const reducedMotion = motionOverride ? motionOverride === 'reduce' : systemReducedMotion
  const c = copyFor(locale)

  const navigateWithTransition = useCallback((next: Route, replace = false) => {
    const transitionDocument = document as TransitionDocument
    if (replace || reducedMotion || !transitionDocument.startViewTransition) {
      navigateRoute(next, replace)
      return
    }

    activeTransition.current?.skipTransition?.()
    const sequence = ++transitionSequence.current
    const root = document.documentElement
    root.dataset.hasRouteTransition = 'true'
    root.dataset.routeTransition = transitionFor(route, next)
    root.dataset.routeDirection = routeDepth[next.name] >= routeDepth[route.name] ? 'forward' : 'reverse'

    try {
      const transition = transitionDocument.startViewTransition(() => {
        flushSync(() => navigateRoute(next, replace))
      })
      activeTransition.current = transition
      void transition.finished
        .catch(() => undefined)
        .finally(() => {
          if (transitionSequence.current !== sequence) return
          activeTransition.current = null
          delete root.dataset.routeTransition
          delete root.dataset.routeDirection
        })
    } catch {
      delete root.dataset.routeTransition
      delete root.dataset.routeDirection
      navigateRoute(next, replace)
    }
  }, [navigateRoute, reducedMotion, route])

  useEffect(() => {
    document.documentElement.lang = locale
    localStorage.setItem('olivetti-locale', locale)
  }, [locale])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      document.querySelector<HTMLElement>('#main-content h1')?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [route])

  const resetExperience = useCallback(() => {
    setMediaPlaying(false)
    setLocale('it')
    setLastQuestion(DEFAULT_QUESTION)
    setLastCategory(DEFAULT_CATEGORY)
    setLastStory('')
    sessionStorage.removeItem('olivetti-last-question')
    sessionStorage.removeItem('olivetti-last-category')
    sessionStorage.removeItem('olivetti-last-story')
    navigateRoute({ name: 'attract' }, true)
    window.scrollTo(0, 0)
  }, [navigateRoute])

  const { secondsLeft, continueSession } = useIdleReset({
    enabled: route.name !== 'attract' && route.name !== 'not-found',
    suspended: mediaPlaying,
    onReset: resetExperience
  })

  const toggleMotion = () => {
    const next = reducedMotion ? 'full' : 'reduce'
    setMotionOverride(next)
    localStorage.setItem('olivetti-motion', next)
  }

  const goHome = () => {
    setMediaPlaying(false)
    navigateWithTransition({ name: 'attract' })
  }

  const goBack = () => {
    setMediaPlaying(false)
    if (route.name === 'story') navigateWithTransition({ name: 'question', id: lastQuestion })
    else if (route.name === 'question') navigateWithTransition({ name: 'category', slug: getQuestion(route.id)?.categorySlug ?? lastCategory })
    else if (route.name === 'category') navigateWithTransition({ name: 'explore' })
    else if (route.name === 'explore') navigateWithTransition({ name: 'attract' })
    else navigateWithTransition({ name: 'attract' })
  }

  const openCategory = (slug: string) => {
    setLastCategory(slug)
    sessionStorage.setItem('olivetti-last-category', slug)
    navigateWithTransition({ name: 'category', slug })
  }

  const openQuestion = (id: string) => {
    const categorySlug = getQuestion(id)?.categorySlug
    setLastQuestion(id)
    sessionStorage.setItem('olivetti-last-question', id)
    if (categorySlug) {
      setLastCategory(categorySlug)
      sessionStorage.setItem('olivetti-last-category', categorySlug)
    }
    navigateWithTransition({ name: 'question', id })
  }

  const openStory = (id: string, questionId: string) => {
    setLastQuestion(questionId)
    setLastStory(id)
    sessionStorage.setItem('olivetti-last-question', questionId)
    sessionStorage.setItem('olivetti-last-story', id)
    navigateWithTransition({ name: 'story', id })
  }

  const announcement = useMemo(() => {
    if (route.name === 'attract') return 'Olivetti Vivo'
    if (route.name === 'explore') return c.choosePerspective
    if (route.name === 'category') return getCategory(route.slug)?.title[locale] ?? c.routeNotFound
    if (route.name === 'question') return getQuestion(route.id)?.prompt[locale] ?? c.routeNotFound
    if (route.name === 'story') return getStory(route.id)?.title[locale] ?? c.routeNotFound
    return c.routeNotFound
  }, [c, locale, route])

  return (
    <div className={`app ${reducedMotion ? 'app--reduced-motion' : ''} ${motionOverride === 'full' ? 'app--force-motion' : ''}`.trim()}>
      <Starfield animation={!reducedMotion} />
      <a className="skip-link" href="#main-content">{c.skip}</a>
      <Header
        route={route}
        locale={locale}
        reducedMotion={reducedMotion}
        onLocaleChange={setLocale}
        onToggleMotion={toggleMotion}
        onHome={goHome}
        onBack={goBack}
      />
      <div className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</div>
      <main id="main-content">
        {route.name === 'attract' && (
          <AttractPage locale={locale} reducedMotion={reducedMotion} onEnter={() => navigateWithTransition({ name: 'explore' })} />
        )}
        {route.name === 'explore' && (
          <ExplorePage
            locale={locale}
            reducedMotion={reducedMotion}
            onCategory={openCategory}
          />
        )}
        {route.name === 'category' && (
          <CategoryPage
            slug={route.slug}
            locale={locale}
            reducedMotion={reducedMotion}
            transitionQuestionId={lastQuestion}
            onQuestion={openQuestion}
            onExplore={() => navigateWithTransition({ name: 'explore' })}
          />
        )}
        {route.name === 'question' && (
          <QuestionPage
            id={route.id}
            locale={locale}
            reducedMotion={reducedMotion}
            transitionStoryId={lastStory}
            onStory={(id) => openStory(id, route.id)}
            onCategory={() => openCategory(getQuestion(route.id)?.categorySlug ?? lastCategory)}
          />
        )}
        {route.name === 'story' && (
          <StoryPage
            id={route.id}
            locale={locale}
            questionId={getQuestion(lastQuestion) ? lastQuestion : DEFAULT_QUESTION}
            reducedMotion={reducedMotion}
            onCategory={openCategory}
            onQuestion={openQuestion}
            onPlayingChange={setMediaPlaying}
          />
        )}
        {route.name === 'not-found' && <NotFoundPage locale={locale} onHome={goHome} />}
      </main>
      <IdleWarning locale={locale} seconds={secondsLeft} onContinue={continueSession} />
    </div>
  )
}
