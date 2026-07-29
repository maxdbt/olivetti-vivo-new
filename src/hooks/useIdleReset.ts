import { useCallback, useEffect, useRef, useState } from 'react'

const ACTIVITY_EVENTS: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'wheel', 'touchstart']

interface IdleResetOptions {
  enabled: boolean
  timeoutMs?: number
  warningMs?: number
  suspended?: boolean
  onReset: () => void
}

export function useIdleReset({
  enabled,
  timeoutMs = 90_000,
  warningMs = 15_000,
  suspended = false,
  onReset
}: IdleResetOptions) {
  const lastActivity = useRef(Date.now())
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)

  const continueSession = useCallback(() => {
    lastActivity.current = Date.now()
    setSecondsLeft(null)
  }, [])

  useEffect(() => {
    if (!enabled || suspended) {
      setSecondsLeft(null)
      lastActivity.current = Date.now()
      return
    }

    const markActivity = () => continueSession()
    ACTIVITY_EVENTS.forEach((eventName) => window.addEventListener(eventName, markActivity, { passive: true }))

    const interval = window.setInterval(() => {
      const remaining = timeoutMs - (Date.now() - lastActivity.current)
      if (remaining <= 0) {
        setSecondsLeft(null)
        lastActivity.current = Date.now()
        onReset()
        return
      }

      if (remaining <= warningMs) {
        setSecondsLeft(Math.ceil(remaining / 1000))
      } else {
        setSecondsLeft(null)
      }
    }, 250)

    return () => {
      ACTIVITY_EVENTS.forEach((eventName) => window.removeEventListener(eventName, markActivity))
      window.clearInterval(interval)
    }
  }, [continueSession, enabled, onReset, suspended, timeoutMs, warningMs])

  return { secondsLeft, continueSession }
}
