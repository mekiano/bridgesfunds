import { useEffect } from 'react'
import { api, SESSION_EXPIRED_EVENT } from './api'

const activityEvents = ['pointerdown', 'keydown', 'wheel', 'touchmove']
const activityInterval = 10_000
const retryInterval = 5_000

export function useSessionTimeout(enabled, signInPath) {
  useEffect(() => {
    if (!enabled) return

    let stopped = false
    let deadline = 0
    let sessionTimer
    let heartbeatTimer
    let nextHeartbeat = 0
    let syncing = false
    let activityPending = false

    function expire() {
      if (stopped) return
      stopped = true
      window.location.replace(signInPath + '?expired=1')
    }

    async function sync(reportActivity = false) {
      if (stopped || syncing) return
      syncing = true
      if (reportActivity) {
        activityPending = false
        nextHeartbeat = Date.now() + activityInterval
      }
      try {
        const session = await api('/session/activity/', reportActivity ? { method: 'POST' } : undefined)
        if (stopped) return
        if (session.idle_remaining_ms <= 0) {
          expire()
          return
        }
        deadline = Date.now() + session.idle_remaining_ms
        window.clearTimeout(sessionTimer)
        sessionTimer = window.setTimeout(sync, session.idle_remaining_ms)
      } catch (error) {
        if (stopped) return
        if (error.status === 401 || (deadline && Date.now() >= deadline)) {
          expire()
          return
        }
        window.clearTimeout(sessionTimer)
        sessionTimer = window.setTimeout(sync, retryInterval)
      } finally {
        syncing = false
        if (!stopped && activityPending) queueHeartbeat()
      }
    }

    function queueHeartbeat() {
      window.clearTimeout(heartbeatTimer)
      heartbeatTimer = window.setTimeout(() => {
        if (document.visibilityState === 'visible') sync(true)
      }, Math.max(0, nextHeartbeat - Date.now()))
    }

    function recordActivity(event) {
      if (!event.isTrusted || stopped || activityPending || document.visibilityState !== 'visible') return
      activityPending = true
      queueHeartbeat()
    }

    function checkOnReturn() {
      if (document.visibilityState === 'visible') sync()
    }

    window.addEventListener(SESSION_EXPIRED_EVENT, expire)
    window.addEventListener('pageshow', checkOnReturn)
    document.addEventListener('visibilitychange', checkOnReturn)
    for (const event of activityEvents) {
      document.addEventListener(event, recordActivity, { passive: true, capture: true })
    }
    sync()

    return () => {
      stopped = true
      window.clearTimeout(sessionTimer)
      window.clearTimeout(heartbeatTimer)
      window.removeEventListener(SESSION_EXPIRED_EVENT, expire)
      window.removeEventListener('pageshow', checkOnReturn)
      document.removeEventListener('visibilitychange', checkOnReturn)
      for (const event of activityEvents) document.removeEventListener(event, recordActivity, true)
    }
  }, [enabled, signInPath])
}
