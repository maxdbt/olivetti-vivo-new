import { useEffect } from 'react'
import type { Locale } from '../data/types'
import { copyFor } from '../data/ui'
import { Starfield } from '../components/Starfield'

interface AttractPageProps {
  locale: Locale
  reducedMotion: boolean
  onEnter: () => void
}

export function AttractPage({ locale, reducedMotion, onEnter }: AttractPageProps) {
  const c = copyFor(locale)

  useEffect(() => {
    const handleEnter = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const target = event.target
      if (target instanceof HTMLElement && target.closest('button, a, input, select, textarea, [contenteditable="true"]')) return
      event.preventDefault()
      onEnter()
    }

    window.addEventListener('keydown', handleEnter)
    return () => window.removeEventListener('keydown', handleEnter)
  }, [onEnter])

  return (
    <section
      className="screen attract-screen"
      aria-labelledby="attract-title"
      data-motion={reducedMotion ? 'off' : 'on'}
    >
      <Starfield animation={!reducedMotion} />
      <div className="attract-content">
        <p className="eyebrow">{c.demo}</p>
        <div className="attract-lockup">
          <h1 id="attract-title" tabIndex={-1}>Olivetti Vivo</h1>
          <img className="attract-typewriter" src={`${import.meta.env.BASE_URL}media/typewriter.png`} alt="" />
        </div>
        <div className="attract-entry">
          <p className="attract-tagline">{c.tagline}</p>
          <button className="enter-button" type="button" onClick={onEnter}>
            <span>{c.enter}</span>
            <span className="enter-button__arrow" aria-hidden="true">→</span>
          </button>
          <p className="keyboard-hint">{c.enterKeyboard}</p>
        </div>
      </div>
      <p className="attract-footer">
        Associazione Archivio Storico Olivetti <span>·</span> Demo interattiva 2026
      </p>
    </section>
  )
}
