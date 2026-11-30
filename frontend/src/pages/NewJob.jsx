
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  createJob,
  getCategories,
} from '../api/jobs.js'
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  Wallet,
  FileText,
  ClipboardList,
  Save,
  Sparkles,
  Clock3,
  Globe2,
  Building2,
  Monitor,
  CheckCircle2,
} from 'lucide-react'

const initialForm = {
  title: '',
  description: '',
  responsibilities: '',
  requirements: '',
  category_id: '',
  employment_type: 'full_time',
  workplace_type: 'onsite',
  location: '',
  country: '',
  salary_min: '',
  salary_max: '',
  salary_currency: 'USD',
  salary_period: 'year',
}

const styles = {
  page: {
    maxWidth: 1180,
    margin: '0 auto',
    padding: '30px 20px 100px',
    color: '#172033',
  },

  back: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    color: '#64748b',
    textDecoration: 'none',
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 22,
  },

  hero: {
    background:
      'radial-gradient(ellipse at 85% 20%, rgba(236,72,153,.28), transparent 38%), linear-gradient(120deg, #0f0c29 0%, #211448 65%, #302b63 100%)',
    borderRadius: 20,
    padding: '32px 34px',
    color: '#fff',
    marginBottom: 28,
    position: 'relative',
    overflow: 'hidden',
  },

  heroIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    background:
      'linear-gradient(135deg, rgba(124,58,237,.4), rgba(236,72,153,.3))',
    border: '1px solid rgba(255,255,255,.15)',
    display: 'grid',
    placeItems: 'center',
    marginBottom: 18,
  },

  heroTitle: {
    fontSize: 'clamp(25px, 4vw, 34px)',
    fontWeight: 750,
    letterSpacing: '-1px',
    margin: '0 0 9px',
  },

  heroText: {
    color: '#d1d5e5',
    fontSize: 14,
    lineHeight: 1.7,
    maxWidth: 620,
    margin: 0,
  },

  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: 'rgba(124,58,237,.2)',
    border: '1px solid rgba(192,132,252,.25)',
    color: '#f3e8ff',
    padding: '7px 11px',
    borderRadius: 30,
    fontSize: 12,
    fontWeight: 650,
    marginTop: 20,
  },

  layout: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 285px',
    gap: 22,
    alignItems: 'start',
  },

  main: {
    display: 'grid',
    gap: 20,
    minWidth: 0,
  },

  card: {
    background: '#fff',
    border: '1px solid #e7e4ef',
    borderRadius: 16,
    padding: '25px',
    boxShadow: '0 3px 14px rgba(76,29,149,0.035)',
  },

  sectionHead: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 23,
  },

  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    background: '#f3e8ff',
    color: '#7c3aed',
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 750,
    margin: '0 0 4px',
    color: '#172033',
  },

  sectionDescription: {
    fontSize: 12,
    color: '#8792a4',
    margin: 0,
  },

  grid2: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: 18,
  },

  grid3: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: 15,
  },

  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    minWidth: 0,
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    fontWeight: 650,
    color: '#344054',
  },

  required: {
    color: '#dc5252',
    marginLeft: 3,
  },

  input: {
    width: '100%',
    boxSizing: 'border-box',
    minHeight: 44,
    border: '1px solid #dce2eb',
    borderRadius: 9,
    padding: '11px 13px',
    fontSize: 14,
    color: '#172033',
    background: '#fff',
    outlineColor: '#7c3aed',
    fontFamily: 'inherit',
  },

  textarea: {
    width: '100%',
    boxSizing: 'border-box',
    border: '1px solid #dce2eb',
    borderRadius: 9,
    padding: '12px 13px',
    fontSize: 14,
    lineHeight: 1.65,
    color: '#172033',
    background: '#fff',
    resize: 'vertical',
    outlineColor: '#7c3aed',
    fontFamily: 'inherit',
  },

  hint: {
    fontSize: 11,
    color: '#929cac',
    lineHeight: 1.5,
  },

  sidebar: {
    display: 'grid',
    gap: 16,
    position: 'sticky',
    top: 20,
  },

  sideCard: {
    background: '#fff',
    border: '1px solid #e7e4ef',
    borderRadius: 15,
    padding: 21,
  },

  sideTitle: {
    fontSize: 14,
    fontWeight: 750,
    margin: '0 0 17px',
    color: '#172033',
  },

  step: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 16,
  },

  stepNumber: {
    width: 25,
    height: 25,
    borderRadius: 8,
    background: '#f3e8ff',
    color: '#7c3aed',
    display: 'grid',
    placeItems: 'center',
    fontSize: 12,
    fontWeight: 750,
    flexShrink: 0,
  },

  stepText: {
    fontSize: 12,
    color: '#667085',
    lineHeight: 1.55,
  },

  note: {
    background: '#faf5ff',
    border: '1px solid #e9d5ff',
    borderRadius: 12,
    padding: 15,
    color: '#526482',
    fontSize: 12,
    lineHeight: 1.65,
  },

  error: {
    background: '#fff1f1',
    border: '1px solid #ffd5d5',
    color: '#b42318',
    padding: '12px 15px',
    borderRadius: 10,
    fontSize: 13,
    marginBottom: 15,
  },

  footer: {
    position: 'sticky',
    bottom: 12,
    zIndex: 5,
    marginTop: 22,
    padding: '14px 18px',
    background: 'rgba(255,255,255,0.96)',
    backdropFilter: 'blur(12px)',
    border: '1px solid #e9d5ff',
    boxShadow: '0 8px 28px rgba(76,29,149,0.09)',
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },

  primaryButton: {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
    color: '#fff',
    border: 0,
    borderRadius: 9,
    padding: '12px 20px',
    fontSize: 13,
    fontWeight: 700,
    cursor: 'pointer',
    minHeight: 44,
    boxShadow: '0 5px 16px rgba(124,58,237,.2)',
  },

  secondaryButton: {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    background: '#fff',
    color: '#475467',
    border: '1px solid #dce2eb',
    borderRadius: 9,
    padding: '11px 15px',
    fontSize: 13,
    fontWeight: 650,
    cursor: 'pointer',
    minHeight: 44,
    textDecoration: 'none',
  },
}

function Field({ label, required, hint, children }) {
  return (
    <div style={styles.field}>
      <label style={styles.label}>
        {label}
        {required && <span style={styles.required}>*</span>}
      </label>
      {children}
      {hint && <span style={styles.hint}>{hint}</span>}
    </div>
  )
}

function Section({ icon: Icon, title, description, children }) {
  return (
    <section style={styles.card}>
      <div style={styles.sectionHead}>
        <div style={styles.sectionIcon}>
          <Icon size={19} />
        </div>
        <div>
          <h2 style={styles.sectionTitle}>{title}</h2>
          <p style={styles.sectionDescription}>{description}</p>
        </div>
      </div>
      {children}
    </section>
  )
}

export default function NewJob() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getCategories()
      .then((r) => setCategories(r.data.categories || []))
      .catch(() => {})
  }, [])

  const set = (key) => (e) => {
    setForm((previous) => ({
      ...previous,
      [key]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      const payload = { ...form }

      if (!payload.category_id) delete payload.category_id
      if (!payload.salary_min) delete payload.salary_min
      if (!payload.salary_max) delete payload.salary_max

      await createJob(payload)
      navigate('/my-jobs')
    } catch (err) {
      setError(
        err?.response?.data?.error || 'Failed to create job. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={styles.page}>
      <Link to="/my-jobs" style={styles.back}>
        <ArrowLeft size={16} />
        Back to My Jobs
      </Link>

      <header style={styles.hero}>
        <div style={styles.heroIcon}>
          <BriefcaseBusiness size={24} />
        </div>

        <h1 style={styles.heroTitle}>Create a New Opportunity</h1>
        <p style={styles.heroText}>
          Build a clear and compelling job listing to connect with the right
          technology professionals around the world.
        </p>

        <div style={styles.badge}>
          <Clock3 size={13} />
          Draft mode · Not published
        </div>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="new-job-layout" style={styles.layout}>
          <div style={styles.main}>
            <Section
              icon={FileText}
              title="Job Information"
              description="Start with the essential details of this opportunity."
            >
              <Field
                label="Job title"
                required
                hint="Use a clear, specific professional title."
              >
                <input
                  style={styles.input}
                  value={form.title}
                  onChange={set('title')}
                  placeholder="e.g. Senior React Developer"
                  required
                />
              </Field>

              <div className="new-job-grid-two" style={styles.grid2}>
                <Field label="Job category">
                  <select
                    style={styles.input}
                    value={form.category_id}
                    onChange={set('category_id')}
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Employment type">
                  <select
                    style={styles.input}
                    value={form.employment_type}
                    onChange={set('employment_type')}
                  >
                    <option value="full_time">Full-time</option>
                    <option value="part_time">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="contract_to_hire">Contract to hire</option>
                    <option value="permanent">Permanent</option>
                  </select>
                </Field>
              </div>

              <Field
                label="Job description"
                required
                hint="Explain the role, team and purpose of the position."
              >
                <textarea
                  style={styles.textarea}
                  rows={6}
                  value={form.description}
                  onChange={set('description')}
                  placeholder="Introduce the opportunity and explain what the successful candidate will work on..."
                  required
                />
              </Field>
            </Section>

            <Section
              icon={ClipboardList}
              title="Responsibilities & Requirements"
              description="Help candidates understand what the role involves."
            >
              <Field
                label="Key responsibilities"
                hint="List the main duties and expected contributions."
              >
                <textarea
                  style={styles.textarea}
                  rows={5}
                  value={form.responsibilities}
                  onChange={set('responsibilities')}
                  placeholder="• Design and develop applications&#10;• Collaborate with engineering teams&#10;• Maintain code quality..."
                />
              </Field>

              <Field
                label="Candidate requirements"
                hint="Include skills, experience and qualifications."
              >
                <textarea
                  style={styles.textarea}
                  rows={5}
                  value={form.requirements}
                  onChange={set('requirements')}
                  placeholder="• Relevant professional experience&#10;• Strong technical knowledge&#10;• Good communication skills..."
                />
              </Field>
            </Section>

            <Section
              icon={MapPin}
              title="Workplace & Location"
              description="Specify where and how the candidate will work."
            >
              <Field label="Workplace arrangement">
                <div className="new-job-grid-three" style={styles.grid3}>
                  {[
                    { value: 'onsite', label: 'Onsite', icon: Building2 },
                    { value: 'remote', label: 'Remote', icon: Monitor },
                    { value: 'hybrid', label: 'Hybrid', icon: Globe2 },
                  ].map((option) => {
                    const Icon = option.icon
                    const active = form.workplace_type === option.value

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() =>
                          setForm((previous) => ({
                            ...previous,
                            workplace_type: option.value,
                          }))
                        }
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                          minHeight: 46,
                          borderRadius: 9,
                          border: active
                            ? '1px solid #7c3aed'
                            : '1px solid #dce2eb',
                          background: active ? '#f3e8ff' : '#fff',
                          color: active ? '#7c3aed' : '#667085',
                          fontWeight: 650,
                          fontSize: 12,
                          cursor: 'pointer',
                        }}
                      >
                        <Icon size={16} />
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </Field>

              <div className="new-job-grid-two" style={styles.grid2}>
                <Field label="City / Location">
                  <input
                    style={styles.input}
                    value={form.location}
                    onChange={set('location')}
                    placeholder="e.g. London"
                  />
                </Field>

                <Field
                  label="Country code"
                  hint="Use a two-letter country code, e.g. US, JP, NP."
                >
                  <input
                    style={styles.input}
                    value={form.country}
                    onChange={set('country')}
                    placeholder="e.g. US"
                    maxLength={2}
                  />
                </Field>
              </div>
            </Section>

            <Section
              icon={Wallet}
              title="Compensation"
              description="Add salary details if they are available."
            >
              <div className="new-job-grid-two" style={styles.grid2}>
  <Field label="Minimum salary">
    <input
      style={styles.input}
      type="number"
      min="0"
      step="0.01"
      value={form.salary_min}
      onChange={set('salary_min')}
      placeholder={form.salary_period === 'hour' ? 'e.g. 60' : 'e.g. 50000'}
    />
  </Field>

  <Field label="Maximum salary">
    <input
      style={styles.input}
      type="number"
      min="0"
      step="0.01"
      value={form.salary_max}
      onChange={set('salary_max')}
      placeholder={form.salary_period === 'hour' ? 'e.g. 75' : 'e.g. 80000'}
    />
  </Field>
</div>

<div className="new-job-grid-two" style={styles.grid2}>
  <Field label="Currency">
    <input
      style={styles.input}
      value={form.salary_currency}
      onChange={set('salary_currency')}
      placeholder="USD"
      maxLength={3}
    />
  </Field>

  <Field label="Salary period" hint="Is the salary annual or hourly?">
    <select
      style={styles.input}
      value={form.salary_period}
      onChange={set('salary_period')}
    >
      <option value="year">Per year (annual salary)</option>
      <option value="hour">Per hour (contract rate)</option>
    </select>
  </Field>
</div>

              <p style={styles.hint}>
                Compensation details can help candidates understand the
                opportunity.
              </p>
            </Section>

            {error && <div style={styles.error}>{error}</div>}
          </div>

          <aside style={styles.sidebar}>
            <div style={styles.sideCard}>
              <h3 style={styles.sideTitle}>Your publishing workflow</h3>

              <div style={styles.step}>
                <div style={styles.stepNumber}>1</div>
                <div style={styles.stepText}>
                  <strong style={{ color: '#7c3aed' }}>
                    Create a draft
                  </strong>
                  <br />
                  Add the role details and save your job.
                </div>
              </div>

              <div style={styles.step}>
                <div style={styles.stepNumber}>2</div>
                <div style={styles.stepText}>
                  <strong style={{ color: '#344054' }}>
                    Review the listing
                  </strong>
                  <br />
                  Check the details and make any necessary changes.
                </div>
              </div>

              <div style={{ ...styles.step, marginBottom: 0 }}>
                <div style={styles.stepNumber}>3</div>
                <div style={styles.stepText}>
                  <strong style={{ color: '#344054' }}>
                    Approval & publishing
                  </strong>
                  <br />
                  Follow your organization's approval process.
                </div>
              </div>
            </div>

            <div style={styles.sideCard}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  marginBottom: 12,
                }}
              >
                <Sparkles size={18} color="#ec4899" />
                <h3 style={{ ...styles.sideTitle, margin: 0 }}>
                  A better job post
                </h3>
              </div>

              <p
                style={{
                  ...styles.stepText,
                  margin: 0,
                  lineHeight: 1.8,
                }}
              >
                Clear job titles, detailed responsibilities and realistic
                requirements help candidates understand whether a role is
                right for them.
              </p>
            </div>

            <div style={styles.note}>
              <CheckCircle2
                size={16}
                style={{ verticalAlign: 'middle', marginRight: 6 }}
              />
              <strong>Draft is private.</strong>
              <br />
              Creating a draft does not publish the job to the public careers
              page.
            </div>
          </aside>
        </div>

        <div style={styles.footer}>
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 750,
                color: '#26344a',
              }}
            >
              Ready to save your job?
            </div>
            <div
              style={{
                fontSize: 11,
                color: '#8792a4',
                marginTop: 4,
              }}
            >
              Your job will be saved as a draft.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/my-jobs" style={styles.secondaryButton}>
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              style={{
                ...styles.primaryButton,
                opacity: saving ? 0.65 : 1,
                cursor: saving ? 'wait' : 'pointer',
              }}
            >
              <Save size={16} />
              {saving ? 'Saving...' : 'Save Job Draft'}
            </button>
          </div>
        </div>
      </form>

      <style>{`
        @media (max-width: 850px) {
          .new-job-layout {
            grid-template-columns: 1fr !important;
          }

          .new-job-layout aside {
            position: static !important;
          }
        }

        @media (max-width: 650px) {
          .new-job-grid-two,
          .new-job-grid-three {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 480px) {
          .new-job-footer {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>
    </div>
  )
}
