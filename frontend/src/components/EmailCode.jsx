import { useEffect, useState } from 'react'

export function useEmailCode() {
  const [id, setId] = useState(null)
  const [resendAt, setResendAt] = useState(0)
  const [resent, setResent] = useState(false)

  function fields(data, submitter) {
    const { verification_code, ...values } = data
    return id && submitter?.value !== 'resend'
      ? { ...values, verification_id: id, verification_code }
      : values
  }

  function handleResponse(response) {
    if (!response.verification_id) return false
    setResent(Boolean(id))
    setId(response.verification_id)
    setResendAt(Date.now() + (response.resend_after ?? 60) * 1000)
    return true
  }

  function handleError(error) {
    if (error.status === 429 && error.retryAfter > 0) {
      setResendAt(Date.now() + error.retryAfter * 1000)
    }
  }

  function reset() {
    setId(null)
    setResent(false)
    setResendAt(0)
  }

  return { id, fields, handleResponse, handleError, resendAt, resent, reset }
}

export default function EmailCode({ id, field, resent, recovery, t = value => value }) {
  const sent = recovery
    ? 'If an account matches that email, a verification code was sent.'
    : 'Check your inbox for a six-digit code.'
  return <div className="grid gap-3">
    <p key={id} role="status">{t(resent ? (recovery ? 'If an account matches that email, a new code was sent.' : 'A new code was sent. Check your inbox.') : sent)} {t('The code expires in 10 minutes.')}</p>
    <label className="grid gap-2">{t('Verification code')}
      <input key={id} name="verification_code" className={field} inputMode="numeric" autoComplete="one-time-code"
        pattern="[0-9]{6}" maxLength={6} required autoFocus />
    </label>
  </div>
}

export function EmailCodeActions({ busy, onBack, resendAt, t = value => value }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    setNow(Date.now())
    const ticker = window.setInterval(() => {
      const current = Date.now()
      setNow(current)
      if (current >= resendAt) window.clearInterval(ticker)
    }, 1000)
    return () => window.clearInterval(ticker)
  }, [resendAt])
  const remaining = Math.max(0, Math.ceil((resendAt - now) / 1000))

  return <div className="flex flex-wrap gap-4 text-sm font-semibold text-forest">
    <button type="submit" value="resend" formNoValidate className="underline disabled:opacity-60" disabled={busy || remaining > 0}>
      {t('Resend code')}{remaining > 0 && <span> ({remaining}s)</span>}
    </button>
    <button type="button" onClick={onBack} className="underline" disabled={busy}>{t('Edit details')}</button>
  </div>
}
