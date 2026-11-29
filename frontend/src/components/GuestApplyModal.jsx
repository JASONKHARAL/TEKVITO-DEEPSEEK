import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Turnstile } from '@marsidev/react-turnstile'
import { guestApply } from '../api/applications.js'

const SITE_KEY = '0x4AAAAAAGS1av2O0W5KzD8q'

const STYLES = `
.ga-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(17, 24, 39, 0.6);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: ga-fade-in 0.18s ease-out;
}

@keyframes ga-fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

.ga-modal {
  position: relative;
  width: 100%;
  max-width: 580px;
  max-height: calc(100vh - 48px);
  overflow-y: auto;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 24px 64px rgba(15, 23, 42, 0.25), 0 8px 24px rgba(15, 23, 42, 0.12);
  padding: 32px 32px 28px;
  animation: ga-slide-up 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes ga-slide-up {
  from { opacity: 0; transform: translateY(24px) scale(0.98); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

.ga-modal::-webkit-scrollbar { width: 8px; }
.ga-modal::-webkit-scrollbar-track { background: transparent; }
.ga-modal::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 4px; }
.ga-modal::-webkit-scrollbar-thumb:hover { background: #d1d5db; }

.ga-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;
}

.ga-eyebrow {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #7c3aed;
  margin-bottom: 6px;
}

.ga-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: #111827;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.ga-close {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: #f3f4f6;
  color: #6b7280;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  transition: all 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ga-close:hover:not(:disabled) { background: #e5e7eb; color: #111827; }
.ga-close:disabled { opacity: 0.4; cursor: not-allowed; }

.ga-subtitle {
  margin: 0 0 24px;
  font-size: 14px;
  color: #6b7280;
  line-height: 1.55;
}

.ga-form { display: flex; flex-direction: column; gap: 18px; }

.ga-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.ga-field { display: flex; flex-direction: column; gap: 6px; }

.ga-label {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.ga-label-hint {
  font-size: 11px;
  font-weight: 400;
  color: #9ca3af;
}

.ga-input {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 1.5px solid #e5e7eb;
  border-radius: 10px;
  font-size: 14px;
  font-family: inherit;
  color: #111827;
  background: #ffffff;
  transition: all 0.15s;
  outline: none;
}

.ga-input::placeholder { color: #9ca3af; }
.ga-input:hover:not(:focus) { border-color: #d1d5db; }
.ga-input:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.12);
}

.ga-textarea {
  resize: vertical;
  min-height: 80px;
  max-height: 200px;
  line-height: 1.5;
}

.ga-file {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1.5px dashed #d1d5db;
  border-radius: 10px;
  background: #fafafa;
  cursor: pointer;
  transition: all 0.15s;
  font-size: 14px;
  color: #6b7280;
}

.ga-file:hover { border-color: #7c3aed; background: #faf5ff; }
.ga-file.has-file {
  border-style: solid;
  border-color: #10b981;
  background: #f0fdf4;
  color: #059669;
}

.ga-file input[type="file"] {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.ga-file-icon { font-size: 16px; }

.ga-file-text {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ga-consent {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  color: #4b5563;
  line-height: 1.5;
  cursor: pointer;
}

.ga-consent input[type="checkbox"] {
  margin-top: 2px;
  width: 16px;
  height: 16px;
  accent-color: #7c3aed;
  cursor: pointer;
  flex-shrink: 0;
}

.ga-consent a {
  color: #7c3aed;
  text-decoration: underline;
  text-decoration-color: rgba(124, 58, 237, 0.3);
  text-underline-offset: 2px;
}

.ga-consent a:hover { text-decoration-color: #7c3aed; }

.ga-captcha { display: flex; justify-content: center; padding: 4px 0; }

.ga-error {
  padding: 12px 14px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 13px;
  line-height: 1.5;
}

.ga-error-link {
  color: #b91c1c;
  font-weight: 700;
  text-decoration: underline;
  margin-left: 4px;
}

.ga-error-link:hover { color: #7f1d1d; }

.ga-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  padding-top: 8px;
  border-top: 1px solid #f3f4f6;
  margin-top: 4px;
}

.ga-btn {
  padding: 11px 22px;
  border-radius: 10px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
}

.ga-btn:disabled { opacity: 0.55; cursor: not-allowed; }

.ga-btn-primary {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(124, 58, 237, 0.25);
}

.ga-btn-primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(124, 58, 237, 0.35);
}

.ga-btn-primary:active:not(:disabled) { transform: translateY(0); }

.ga-btn-secondary {
  background: #ffffff;
  color: #374151;
  border: 1.5px solid #e5e7eb;
}

.ga-btn-secondary:hover:not(:disabled) { background: #f9fafb; border-color: #d1d5db; }

.ga-spinner {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: ga-spin 0.6s linear infinite;
}

@keyframes ga-spin { to { transform: rotate(360deg); } }

@media (max-width: 640px) {
  .ga-backdrop { padding: 0; align-items: flex-end; }

  .ga-modal {
    max-width: 100%;
    max-height: 92vh;
    border-radius: 20px 20px 0 0;
    padding: 24px 20px 20px;
    animation: ga-slide-up-mobile 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes ga-slide-up-mobile {
    from { transform: translateY(100%); }
    to   { transform: translateY(0); }
  }

  .ga-row { grid-template-columns: 1fr; gap: 18px; }
  .ga-actions { flex-direction: column-reverse; }
  .ga-btn { width: 100%; justify-content: center; }
  .ga-title { font-size: 20px; }
}
`

export default function GuestApplyModal({ job, open, onClose, onSuccess }) {
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', password: '', cover_letter: '',
  })
  const [resumeFile, setResumeFile] = useState(null)
  const [consent, setConsent] = useState(false)
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaKey, setCaptchaKey] = useState(0)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape' && !submitting) onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, submitting, onClose])

  if (!open) return null

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!resumeFile) { setError({ type: 'string', message: 'Please upload your resume.' }); return }
    if (!consent) { setError({ type: 'string', message: 'You must agree to the terms.' }); return }
    if (!captchaToken) { setError({ type: 'string', message: 'Please complete the security check.' }); return }

    setSubmitting(true)
    try {
      const fd = new FormData()
      fd.append('first_name', form.first_name)
      fd.append('last_name', form.last_name)
      fd.append('email', form.email)
      fd.append('password', form.password)
      fd.append('cover_letter', form.cover_letter)
      fd.append('consent', '1')
      fd.append('turnstile_token', captchaToken)
      fd.append('resume', resumeFile)

      const res = await guestApply(job.id, fd)
      onSuccess(res.data)
    } catch (err) {
      const data = err?.response?.data
      if (data?.code === 'EMAIL_EXISTS') {
        setError({ type: 'login', message: data.error })
      } else {
        setError({ type: 'string', message: data?.error || 'Failed to submit application.' })
        setCaptchaToken('')
        setCaptchaKey((k) => k + 1)
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <style>{STYLES}</style>
      <div className="ga-backdrop" onClick={() => !submitting && onClose()}>
        <div className="ga-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
          <div className="ga-header">
            <div>
              <div className="ga-eyebrow">APPLY FOR THIS ROLE</div>
              <h2 className="ga-title">{job.title}</h2>
            </div>
            <button
              type="button"
              className="ga-close"
              onClick={onClose}
              disabled={submitting}
              aria-label="Close"
            >×</button>
          </div>

          <p className="ga-subtitle">
            Create your account and submit your application. We'll email you a verification link to activate your account and track your application.
          </p>

          <form onSubmit={handleSubmit} className="ga-form">
            <div className="ga-row">
              <div className="ga-field">
                <label className="ga-label">First name</label>
                <input
                  className="ga-input"
                  name="first_name"
                  value={form.first_name}
                  onChange={handleChange}
                  required
                  autoComplete="given-name"
                />
              </div>
              <div className="ga-field">
                <label className="ga-label">Last name</label>
                <input
                  className="ga-input"
                  name="last_name"
                  value={form.last_name}
                  onChange={handleChange}
                  required
                  autoComplete="family-name"
                />
              </div>
            </div>

            <div className="ga-field">
              <label className="ga-label">Email</label>
              <input
                className="ga-input"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>

            <div className="ga-field">
              <label className="ga-label">Password</label>
              <input
                className="ga-input"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
                autoComplete="new-password"
                placeholder="At least 8 characters"
              />
            </div>

            <div className="ga-field">
              <label className="ga-label">
                Resume <span className="ga-label-hint">PDF, DOC, DOCX — max 5 MB</span>
              </label>
              <label className={`ga-file ${resumeFile ? 'has-file' : ''}`}>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={(e) => setResumeFile(e.target.files[0] || null)}
                  required
                />
                <span className="ga-file-icon">📎</span>
                <span className="ga-file-text">
                  {resumeFile ? resumeFile.name : 'Choose a file…'}
                </span>
              </label>
            </div>

            <div className="ga-field">
              <label className="ga-label">
                Cover letter <span className="ga-label-hint">optional</span>
              </label>
              <textarea
                className="ga-input ga-textarea"
                name="cover_letter"
                rows={4}
                value={form.cover_letter}
                onChange={handleChange}
                placeholder="Tell the employer why you're a great fit…"
              />
            </div>

            <label className="ga-consent">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>
                I agree to the{' '}
                <a href="/terms" target="_blank" rel="noreferrer">Terms</a> and{' '}
                <a href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>
              </span>
            </label>

            <div className="ga-captcha">
              <Turnstile
                key={captchaKey}
                siteKey={SITE_KEY}
                onSuccess={setCaptchaToken}
                onExpire={() => setCaptchaToken('')}
                onError={() => setCaptchaToken('')}
                options={{ theme: 'auto' }}
              />
            </div>

            {error?.type === 'string' && (
              <div className="ga-error">{error.message}</div>
            )}
            {error?.type === 'login' && (
              <div className="ga-error">
                {error.message}{' '}
                <Link to={`/login?redirect=/jobs/${job.id}`} onClick={onClose} className="ga-error-link">
                  Log in to apply →
                </Link>
              </div>
            )}

            <div className="ga-actions">
              <button
                type="button"
                className="ga-btn ga-btn-secondary"
                onClick={onClose}
                disabled={submitting}
              >Cancel</button>
              <button
                type="submit"
                className="ga-btn ga-btn-primary"
                disabled={submitting}
              >
                {submitting ? (
                  <><span className="ga-spinner" /> Submitting…</>
                ) : (
                  'Submit Application'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}