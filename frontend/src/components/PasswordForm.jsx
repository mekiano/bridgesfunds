import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../data/api'
import EmailCode, { EmailCodeActions, useEmailCode } from './EmailCode'

export default function PasswordForm({ className, field, button, signInPath, t = value => value }) {
  const navigate = useNavigate()
  const email = useEmailCode()
  const [status, setStatus] = useState({})

  async function submit(event) {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    if (values.password !== values.confirm_password) {
      setStatus({ error: 'Passwords do not match.' })
      return
    }
    setStatus({ busy: true })
    try {
      const result = await api('/account/password/', {
        method: 'POST', data: email.fields(values, event.nativeEvent.submitter),
      })
      if (email.handleResponse(result)) setStatus({})
      else navigate(signInPath + '?password=changed', { replace: true })
    } catch (error) {
      email.handleError(error)
      setStatus({ error: error.message })
    }
  }

  return <form className={className} onSubmit={submit}>
    <h2 className="text-xl">{t('Change password')}</h2>
    <fieldset hidden={Boolean(email.id)} className={email.id ? 'hidden' : 'grid gap-4'}>
      <label className="grid gap-2">{t('Current password')}<input className={field} name="current_password" type="password" autoComplete="current-password" required /></label>
      <label className="grid gap-2">{t('New password')}<input className={field} name="password" type="password" autoComplete="new-password" required /></label>
      <label className="grid gap-2">{t('Confirm new password')}<input className={field} name="confirm_password" type="password" autoComplete="new-password" required /></label>
    </fieldset>
    {email.id && <EmailCode id={email.id} resent={email.resent} field={field} t={t} />}
    <button className={button} disabled={status.busy}>{t(email.id ? 'Verify and change password' : 'Email me a code')}</button>
    {email.id && <EmailCodeActions resendAt={email.resendAt} busy={status.busy} t={t} onBack={() => { email.reset(); setStatus({}) }} />}
    {status.error && <p role="alert">{t(status.error)}</p>}
  </form>
}
