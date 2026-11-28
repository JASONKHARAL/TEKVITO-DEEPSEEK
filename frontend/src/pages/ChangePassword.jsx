
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LockKeyhole, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react'
import api from '../api/client.js'

export default function ChangePassword() {
  const [form, setForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  })

  const [show, setShow] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setMessage('')
    setError('')
  }

  const toggleShow = field => {
    setShow(prev => ({ ...prev, [field]: !prev[field] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    if (form.new_password !== form.confirm_password) {
      setError('New passwords do not match.')
      return
    }

    if (form.new_password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await api.post('/auth/change-password', form)
      setMessage(response.data?.message || 'Password changed successfully.')
      setForm({
        current_password: '',
        new_password: '',
        confirm_password: '',
      })
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to change password.')
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { label: 'Current password', name: 'current_password' },
    { label: 'New password', name: 'new_password' },
    { label: 'Confirm new password', name: 'confirm_password' },
  ]

  return (
    <div style={{
      width: '100%',
      minHeight: '70vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: '48px 20px 70px',
      boxSizing: 'border-box',
    }}>
      <div style={{ width: '100%', maxWidth: '540px' }}>

        <Link
          to="/profile"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#64748b',
            textDecoration: 'none',
            fontSize: '14px',
            marginBottom: '24px',
          }}
        >
          <ArrowLeft size={17} />
          Back to profile
        </Link>

        <div style={{
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: '18px',
          padding: '32px',
          boxShadow: '0 12px 35px rgba(15, 23, 42, 0.06)',
        }}>

          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: '#eff6ff',
            color: '#2563eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}>
            <LockKeyhole size={25} />
          </div>

          <h1 style={{
            fontSize: '26px',
            fontWeight: 750,
            color: '#111827',
            margin: '0 0 9px',
          }}>
            Change Password
          </h1>

          <p style={{
            color: '#64748b',
            fontSize: '14px',
            lineHeight: 1.6,
            margin: '0 0 28px',
          }}>
            Update your password to keep your TEKVITO account secure.
          </p>

          <div style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            background: '#f8fafc',
            borderRadius: '10px',
            padding: '13px',
            marginBottom: '26px',
            color: '#475569',
            fontSize: '13px',
          }}>
            <ShieldCheck size={20} color="#2563eb" />
            Your new password must contain at least 8 characters.
          </div>

          {message && (
            <div role="status" style={{
              padding: '13px',
              background: '#ecfdf5',
              color: '#047857',
              borderRadius: '9px',
              marginBottom: '20px',
              fontSize: '14px',
            }}>
              {message}
            </div>
          )}

          {error && (
            <div role="alert" style={{
              padding: '13px',
              background: '#fef2f2',
              color: '#b91c1c',
              borderRadius: '9px',
              marginBottom: '20px',
              fontSize: '14px',
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {fields.map(field => (
              <div key={field.name} style={{ marginBottom: '21px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 650,
                  color: '#374151',
                  marginBottom: '9px',
                }}>
                  {field.label}
                </label>

                <div style={{ position: 'relative' }}>
                  <input
                    type={show[field.name] ? 'text' : 'password'}
                    value={form[field.name]}
                    onChange={e => updateField(field.name, e.target.value)}
                    autoComplete="off"
                    required
                    style={{
                      width: '100%',
                      height: '48px',
                      padding: '0 48px 0 14px',
                      border: '1px solid #d1d5db',
                      borderRadius: '9px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      fontSize: '14px',
                      background: '#fff',
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => toggleShow(field.name)}
                    aria-label={show[field.name] ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '13px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      border: 0,
                      background: 'transparent',
                      color: '#64748b',
                      cursor: 'pointer',
                    }}
                  >
                    {show[field.name] ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                height: '49px',
                border: 0,
                borderRadius: '9px',
                background: '#1d4ed8',
                color: '#fff',
                fontWeight: 650,
                fontSize: '14px',
                cursor: loading ? 'wait' : 'pointer',
                opacity: loading ? 0.7 : 1,
                marginTop: '5px',
              }}
            >
              {loading ? 'Updating password...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
