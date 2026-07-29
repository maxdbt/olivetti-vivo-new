import { useCallback, useEffect, useState } from 'react'

export type Route =
  | { name: 'attract' }
  | { name: 'explore' }
  | { name: 'category'; slug: string }
  | { name: 'question'; id: string }
  | { name: 'story'; id: string }
  | { name: 'not-found' }

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, '') || '/'
  const parts = path.split('/').filter(Boolean)

  if (parts.length === 0) return { name: 'attract' }
  if (parts.length === 1 && parts[0] === 'explore') return { name: 'explore' }
  if (parts.length === 2 && parts[0] === 'category') return { name: 'category', slug: decodeURIComponent(parts[1]) }
  if (parts.length === 2 && parts[0] === 'question') return { name: 'question', id: decodeURIComponent(parts[1]) }
  if (parts.length === 2 && parts[0] === 'story') return { name: 'story', id: decodeURIComponent(parts[1]) }
  return { name: 'not-found' }
}

export function routeHash(route: Route): string {
  switch (route.name) {
    case 'attract': return '#/'
    case 'explore': return '#/explore'
    case 'category': return `#/category/${encodeURIComponent(route.slug)}`
    case 'question': return `#/question/${encodeURIComponent(route.id)}`
    case 'story': return `#/story/${encodeURIComponent(route.id)}`
    case 'not-found': return '#/not-found'
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((next: Route, replace = false) => {
    const nextHash = routeHash(next)
    if (replace) {
      window.history.replaceState(null, '', nextHash)
      setRoute(next)
    } else if (window.location.hash === nextHash) {
      setRoute(next)
    } else {
      window.location.hash = nextHash
      setRoute(next)
    }
  }, [])

  return { route, navigate }
}
