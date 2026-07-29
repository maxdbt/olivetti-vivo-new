import { useEffect, useRef } from 'react'
import type { Locale } from '../data/types'
import { copyFor } from '../data/ui'

interface IdleWarningProps {
  locale: Locale
  seconds: number | null
  onContinue: () => void
}

export function IdleWarning({ locale, seconds, onContinue }: IdleWarningProps) {
  const continueButton = useRef<HTMLButtonElement>(null)
  const c = copyFor(locale)

  useEffect(() => {
    if (seconds !== null) continueButton.current?.focus()
  }, [seconds])

  if (seconds === null) return null

  return (
    <div className="idle-backdrop">
      <section className="idle-dialog" role="alertdialog" aria-modal="true" aria-labelledby="idle-title" aria-describedby="idle-body">
        <div className="idle-dialog__count" aria-hidden="true">{seconds}</div>
        <div>
          <p className="eyebrow">Olivetti Vivo</p>
          <h2 id="idle-title">{c.idleTitle}</h2>
          <p id="idle-body">{c.idleBody.replace('{seconds}', String(seconds))}</p>
          <button ref={continueButton} className="primary-button" type="button" onClick={onContinue}>
            {c.continueSession}
          </button>
        </div>
      </section>
    </div>
  )
}
