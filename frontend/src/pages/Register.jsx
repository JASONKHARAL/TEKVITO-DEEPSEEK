
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Turnstile } from '@marsidev/react-turnstile'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../api/client.js'

const SITE_KEY = '0x4AAAAAAGS1av2O0W5KzD8q'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: ''
  })

  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaKey, setCaptchaKey] = useState(0)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [statusToken, setStatusToken] = useState('')
  const [checking, setChecking] = useState(false)
  const [checkExpired, setCheckExpired] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Check verification status while this registration page is open.
  useEffect(() => {
    if (!statusToken) return

    let active = true
    let timer

    const checkStatus = async () => {
      try {
        const res = await api.post('/auth/registration-status', {
          status_token: statusToken
        })

        if (!active) return

        if (res.data.verified === true) {
          navigate('/login', { replace: true })
          return
        }

        timer = setTimeout(checkStatus, 3000)
      } catch (err) {
        if (!active) return

        const status = err?.response?.status

        if (status === 401 || status === 404) {
          setCheckExpired(true)
          setChecking(false)
          return
        }

        // Retry temporary network/server errors.
        timer = setTimeout(checkStatus, 5000)
      }
    }

    setChecking(true)
    checkStatus()

    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [statusToken, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!captchaToken) {
      setError('Please complete the CAPTCHA verification.')
      return
    }

    setLoading(true)

    try {
      const result = await register({
        ...form,
        turnstile_token: captchaToken
      })

      if (!result.status_token) {
        throw new Error('Registration succeeded, but status checking could not start. Please check your email.')
      }

      setStatusToken(result.status_token)
      setCheckExpired(false)
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err.message ||
        'Registration failed'

      setError(msg)
      setCaptchaToken('')
      setCaptchaKey((key) => key + 1)
    } finally {
      setLoading(false)
    }
  }

  if (statusToken) {
    return (
      <div className="page">
        <div className="card auth-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>📬</div>

          <h2>Check your email</h2>

          <p>
            We've sent a verification link to{' '}
            <strong>{form.email}</strong>.
          </p>

          <p className="muted" style={{ marginTop: 12 }}>
            Open the email on your phone or another device and click
            the verification link.
          </p>

          {!checkExpired ? (
            <p className="muted" style={{ marginTop: 20 }}>
              {checking
                ? 'Waiting for email verification... This page will automatically redirect you to login once your email is verified.'
                : 'Waiting for verification...'}
            </p>
          ) : (
            <p className="muted" style={{ marginTop: 20 }}>
              Automatic status checking has expired. You can still
              verify your email using the link we sent.
            </p>
          )}

          <p className="muted" style={{ fontSize: 13, marginTop: 20 }}>
            Didn't receive it? Check your spam folder, or{' '}
            <Link to="/login">go to login</Link> to request a new one.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="card auth-card">
        <h2>Create Account</h2>

        <form onSubmit={handleSubmit}>
          <label>
            First Name
            <input
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Last Name
            <input
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />
          </label>

          <div style={{ margin: '16px 0' }}>
            <Turnstile
              key={captchaKey}
              siteKey={SITE_KEY}
              onSuccess={setCaptchaToken}
              onExpire={() => setCaptchaToken('')}
              onError={() => setCaptchaToken('')}
              options={{ theme: 'auto' }}
            />
          </div>

          {error && <div className="error">{error}</div>}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !captchaToken}
          >
            {loading ? 'Creating…' : 'Create Account'}
          </button>
        </form>

        <p className="muted">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}
