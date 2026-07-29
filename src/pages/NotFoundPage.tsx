import type { Locale } from '../data/types'
import { copyFor } from '../data/ui'

export function NotFoundPage({ locale, onHome }: { locale: Locale; onHome: () => void }) {
  const c = copyFor(locale)
  return (
    <section className="screen not-found-screen">
      <p className="eyebrow">404</p>
      <h1 tabIndex={-1}>{c.routeNotFound}</h1>
      <button className="primary-button" type="button" onClick={onHome}>{c.returnHome}</button>
    </section>
  )
}
