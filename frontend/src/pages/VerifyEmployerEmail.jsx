
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../api/client.js'

export default function VerifyEmployerEmail() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')

  const [status, setStatus] = useState(token ? 'ready' : 'error')
  const [message, setMessage] = useState(
    token ? '' : 'The verification token is missing or invalid.'
  )

  const handleVerify = async () => {
    if (!token || status === 'verifying') return

    setStatus('verifying')
    setMessage('')

    try {
      const response = await api.get('/hire-request/confirm-email', {
        params: { token },
      })

      setStatus('success')
      setMessage(
        response.data.message ||
        'Your email has been verified and your hiring request submitted.'
      )
    } catch (error) {
      setStatus('error')
      setMessage(
        error?.response?.data?.error ||
        'Verification failed. The link may have expired or already been used.'
      )
    }
  }

  return (
    <div className="page">
      <div
        className="card auth-card"
        style={{ textAlign: 'center', maxWidth: 560, margin: '50px auto' }}
      >
        {status === 'ready' && (
          <>
            <div style={{ fontSize: 56, marginBottom: 16 }}>✉️</div>
            <h2>Verify Your Employer Email</h2>
            <p className="muted">
              Please confirm your email address to complete your hiring request.
            </p>
            <button
              className="btn btn-primary"
              style={{ marginTop: 20 }}
              onClick={handleVerify}
            >
              Confirm Email
            </button>
          </>
        )}

        {status === 'verifying' && (
          <>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⏳</div>
            <h2>Verifying Your Email...</h2>
            <p className="muted">Please wait while we process your request.</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
            <h2>Email Verified Successfully!</h2>
            <p className="muted">{message}</p>
            <p>
              Thank you for choosing TEKVITO. Our recruitment team will review
              your hiring request and contact you.
            </p>
            <Link
              to="/"
              className="btn btn-primary"
              style={{ marginTop: 20 }}
            >
              Back to Home
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <div style={{ fontSize: 56, marginBottom: 16 }}>⚠️</div>
            <h2>Verification Unsuccessful</h2>
            <p className="error">{message}</p>
            <p className="muted" style={{ marginTop: 20 }}>
              The link may have expired or already been used.
              Please contact TEKVITO if you need assistance.
            </p>
            <Link
              to="/hire"
              className="btn btn-secondary"
              style={{ marginTop: 16 }}
            >
              Return to Hiring Request
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
