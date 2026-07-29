import type { Locale } from '../data/types'
import { copyFor } from '../data/ui'
import type { Route } from '../hooks/useHashRoute'

interface HeaderProps {
  route: Route
  locale: Locale
  reducedMotion: boolean
  onLocaleChange: (locale: Locale) => void
  onToggleMotion: () => void
  onHome: () => void
  onBack: () => void
}

export function Header({
  route,
  locale,
  reducedMotion,
  onLocaleChange,
  onToggleMotion,
  onHome,
  onBack
}: HeaderProps) {
  const c = copyFor(locale)
  const minimal = route.name === 'attract'

  return (
    <header className={`app-header app-header--${route.name} ${minimal ? 'app-header--minimal' : ''}`}>
      <button className="wordmark" type="button" onClick={onHome} aria-label={c.home}>
        Olivetti Vivo
      </button>

      <div className="header-actions">
        <div className="header-control">
          <span>{c.language}</span>
          <div className="segmented-control" role="group" aria-label={c.language}>
            <button
              type="button"
              className={locale === 'it' ? 'is-active' : ''}
              onClick={() => onLocaleChange('it')}
              aria-pressed={locale === 'it'}
            >
              IT
            </button>
            <button
              type="button"
              className={locale === 'es' ? 'is-active' : ''}
              onClick={() => onLocaleChange('es')}
              aria-pressed={locale === 'es'}
            >
              ES
            </button>
          </div>
        </div>

        <div className="header-control">
          <span>{locale === 'it' ? 'Animazione' : 'Animación'}</span>
          <div
            className="segmented-control"
            role="group"
            aria-label={reducedMotion ? c.restoreMotion : c.reduceMotion}
          >
            <button
              type="button"
              className={!reducedMotion ? 'is-active' : ''}
              onClick={() => reducedMotion && onToggleMotion()}
              aria-label={locale === 'it' ? 'Attiva animazioni' : 'Activar animaciones'}
              aria-pressed={!reducedMotion}
            >
              ON
            </button>
            <button
              type="button"
              className={reducedMotion ? 'is-active' : ''}
              onClick={() => !reducedMotion && onToggleMotion()}
              aria-label={locale === 'it' ? 'Disattiva animazioni' : 'Desactivar animaciones'}
              aria-pressed={reducedMotion}
            >
              OFF
            </button>
          </div>
        </div>
      </div>

      {!minimal && (
        <button className="back-control" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span>
          <span>{c.back}</span>
        </button>
      )}
    </header>
  )
}
