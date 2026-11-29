
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { submitHireRequestForVerification } from '../api/talentRequests.js'
import { listAllSkills } from '../api/skills.js'
import { Turnstile } from '@marsidev/react-turnstile'
import {
  ArrowLeft,
  ArrowRight,
  Globe2,
  Users,
  BriefcaseBusiness,
  ShieldCheck,
  Building2,
  Mail,
  Phone,
  MapPin,
  Clock3,
  CheckCircle2,
  Sparkles,
  Search,
  Target,
  Handshake,
  Send,
  FileCheck2,
  ChevronRight,
} from 'lucide-react'

const SITE_KEY = '0x4AAAAAAGS1av2O0W5KzD8q'

const initialForm = {
  contact_name: '',
  contact_email: '',
  contact_phone: '',
  company_name: '',
  job_title: '',
  job_description: '',
  required_skills: '',
  location: '',
  country: '',
  budget: '',
  timeline: 'flexible',
  preferred_contact: 'email',
}

const css = `
<CodeBlock language="css" editable>
.hire-premium {
  --hire-purple: #7C3AED;
  --hire-pink: #EC4899;
  --hire-cyan: #06B6D4;
  --hire-dark: #111827;
  --hire-muted: #64748B;
  --hire-border: #E8EAF0;
  color: var(--hire-dark);
  max-width: 1240px;
  margin: 0 auto;
  padding: 30px 24px 75px;
  font-family: inherit;
}


.hire-premium * { box-sizing: border-box; }
.hire-premium a { text-decoration: none; }

.hire-back {
display: inline-flex;
align-items: center;
gap: 8px;
color: #64748B;
font-size: 13px;
font-weight: 650;
margin-bottom: 22px;
transition: color .2s;
}

.hire-back:hover { color: var(--hire-purple); }

.hire-hero {
position: relative;
overflow: hidden;
border-radius: 24px;
padding: 58px 55px;
color: white;
background: linear-gradient(115deg, #17112F 0%, #30205D 55%, #173D57 100%);
display: grid;
grid-template-columns: minmax(0, 1.5fr) minmax(230px, .65fr);
gap: 35px;
align-items: center;
isolation: isolate;
box-shadow: 0 22px 55px rgba(35, 23, 75, .16);
}

.hire-hero:before,
.hire-hero:after {
content: "";
position: absolute;
border-radius: 50%;
pointer-events: none;
z-index: -1;
}

.hire-hero:before {
width: 420px;
height: 420px;
right: -130px;
top: -220px;
background: rgba(236,72,153,.20);
filter: blur(60px);
}

.hire-hero:after {
width: 330px;
height: 330px;
right: 25%;
bottom: -260px;
background: rgba(6,182,212,.20);
filter: blur(65px);
}

.hire-eyebrow {
display: inline-flex;
align-items: center;
gap: 8px;
border: 1px solid rgba(255,255,255,.2);
background: rgba(255,255,255,.09);
border-radius: 30px;
padding: 9px 14px;
font-size: 11px;
font-weight: 750;
letter-spacing: 1px;
text-transform: uppercase;
color: #E9D5FF;
}

.hire-hero h1 {
font-size: clamp(34px, 4.4vw, 53px);
line-height: 1.13;
letter-spacing: -1.8px;
margin: 25px 0 18px;
font-weight: 850;
max-width: 700px;
}

.hire-hero h1 span {
background: linear-gradient(90deg, #C4B5FD, #F9A8D4, #67E8F9);
-webkit-background-clip: text;
background-clip: text;
color: transparent;
}

.hire-hero-copy {
max-width: 620px;
color: #D5D2E8;
font-size: 15px;
line-height: 1.9;
margin: 0;
}

.hire-hero-actions {
display: flex;
flex-wrap: wrap;
gap: 14px;
margin-top: 30px;
}

.hire-hero-button {
display: inline-flex;
align-items: center;
justify-content: center;
gap: 10px;
background: linear-gradient(110deg, #7C3AED, #EC4899);
color: white;
padding: 14px 20px;
border-radius: 10px;
font-size: 13px;
font-weight: 750;
box-shadow: 0 8px 22px rgba(124,58,237,.25);
transition: transform .2s, box-shadow .2s;
}

.hire-hero-button:hover {
transform: translateY(-2px);
box-shadow: 0 12px 27px rgba(124,58,237,.35);
}

.hire-hero-secondary {
display: inline-flex;
align-items: center;
gap: 8px;
color: #E9D5FF;
padding: 14px 10px;
font-size: 13px;
font-weight: 650;
}

.hire-hero-secondary:hover { color: white; }

.hire-hero-visual {
display: grid;
place-items: center;
min-height: 250px;
}

.hire-visual-card {
width: min(100%, 275px);
padding: 25px;
border: 1px solid rgba(255,255,255,.17);
border-radius: 20px;
background: rgba(255,255,255,.085);
backdrop-filter: blur(14px);
box-shadow: 0 20px 60px rgba(0,0,0,.16);
}

.hire-visual-icon {
width: 52px;
height: 52px;
border-radius: 15px;
display: grid;
place-items: center;
background: linear-gradient(135deg, rgba(124,58,237,.35), rgba(236,72,153,.25));
color: #E9D5FF;
}

.hire-visual-card h3 {
color: white;
font-size: 18px;
margin: 20px 0 9px;
}

.hire-visual-card p {
color: #D1D5E5;
font-size: 12px;
line-height: 1.8;
margin: 0;
}

.hire-visual-divider {
height: 1px;
background: rgba(255,255,255,.15);
margin: 21px 0;
}

.hire-visual-tags {
display: flex;
flex-wrap: wrap;
gap: 7px;
}

.hire-visual-tags span {
background: rgba(255,255,255,.10);
color: #E9D5FF;
padding: 7px 10px;
border-radius: 20px;
font-size: 10px;
font-weight: 650;
}

.hire-trust-row {
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 15px;
margin: 22px 0 58px;
}

.hire-trust-item {
display: flex;
align-items: center;
gap: 14px;
padding: 20px;
background: white;
border: 1px solid var(--hire-border);
border-radius: 15px;
box-shadow: 0 5px 20px rgba(17,24,39,.025);
transition: transform .2s, box-shadow .2s;
}

.hire-trust-item:hover {
transform: translateY(-3px);
box-shadow: 0 10px 26px rgba(17,24,39,.06);
}

.hire-trust-icon {
width: 44px;
height: 44px;
display: grid;
place-items: center;
flex-shrink: 0;
background: #F3E8FF;
color: var(--hire-purple);
border-radius: 13px;
}

.hire-trust-item:nth-child(2) .hire-trust-icon {
background: #FCE7F3;
color: var(--hire-pink);
}

.hire-trust-item:nth-child(3) .hire-trust-icon {
background: #CFFAFE;
color: #0891B2;
}

.hire-trust-item strong {
display: block;
font-size: 12px;
color: #1F2937;
margin-bottom: 5px;
}

.hire-trust-item small {
color: #8490A1;
font-size: 11px;
}

.hire-intro {
text-align: center;
max-width: 700px;
margin: 0 auto 36px;
}

.hire-intro h2 {
font-size: clamp(25px, 3vw, 34px);
letter-spacing: -1px;
color: #17112F;
margin: 0 0 12px;
font-weight: 800;
}

.hire-intro p {
font-size: 14px;
line-height: 1.9;
color: #718096;
margin: 0;
}

.hire-form-layout {
display: grid;
grid-template-columns: minmax(0, 1fr) 300px;
align-items: start;
gap: 25px;
scroll-margin-top: 25px;
}

.hire-form-main {
display: grid;
gap: 20px;
min-width: 0;
}

.hire-form-card {
background: white;
border: 1px solid var(--hire-border);
border-radius: 17px;
padding: 30px;
box-shadow: 0 5px 22px rgba(17,24,39,.035);
}

.hire-section-head {
display: flex;
align-items: center;
gap: 14px;
margin-bottom: 27px;
padding-bottom: 20px;
border-bottom: 1px solid #F0F1F5;
}

.hire-section-icon {
width: 46px;
height: 46px;
border-radius: 14px;
display: grid;
place-items: center;
background: linear-gradient(135deg, #F3E8FF, #FCE7F3);
color: var(--hire-purple);
flex-shrink: 0;
}

.hire-section-head h3 {
font-size: 16px;
font-weight: 780;
margin: 0 0 6px;
color: #20243A;
}

.hire-section-head p {
font-size: 11px;
margin: 0;
color: #8993A4;
}

.hire-grid-two {
display: grid;
grid-template-columns: repeat(2, minmax(0,1fr));
gap: 17px;
}

.hire-field {
display: flex;
flex-direction: column;
gap: 8px;
min-width: 0;
margin-bottom: 19px;
}

.hire-field:last-child { margin-bottom: 0; }

.hire-field label {
font-size: 12px;
color: #374151;
font-weight: 700;
}

.hire-field label span { color: #EC4899; }

.hire-input,
.hire-textarea,
.hire-select {
width: 100%;
min-height: 47px;
border: 1px solid #E1E5EC;
background: #FCFCFD;
color: #1F2937;
border-radius: 10px;
padding: 12px 14px;
font: inherit;
font-size: 13px;
outline: none;
transition: border-color .2s, box-shadow .2s, background .2s;
}

.hire-input:hover,
.hire-textarea:hover,
.hire-select:hover {
border-color: #C4B5FD;
}

.hire-input:focus,
.hire-textarea:focus,
.hire-select:focus {
border-color: var(--hire-purple);
background: white;
box-shadow: 0 0 0 4px rgba(124,58,237,.09);
}

.hire-input::placeholder,
.hire-textarea::placeholder { color: #A3AAB7; }

.hire-textarea {
min-height: 135px;
resize: vertical;
line-height: 1.8;
}

.hire-field-hint {
font-size: 10px;
line-height: 1.6;
color: #929BAB;
}

.hire-aside {
position: sticky;
top: 20px;
display: grid;
gap: 16px;
}

.hire-aside-card {
background: white;
border: 1px solid var(--hire-border);
border-radius: 16px;
padding: 23px;
box-shadow: 0 5px 22px rgba(17,24,39,.03);
}

.hire-aside-card h3 {
font-size: 15px;
color: #20243A;
margin: 0 0 21px;
font-weight: 800;
}

.hire-benefit {
display: flex;
gap: 12px;
margin-bottom: 20px;
}

.hire-benefit:last-child { margin-bottom: 0; }

.hire-benefit-icon {
width: 34px;
height: 34px;
border-radius: 10px;
background: #F3E8FF;
color: var(--hire-purple);
display: grid;
place-items: center;
flex-shrink: 0;
font-size: 12px;
font-weight: 800;
}

.hire-benefit:nth-of-type(2) .hire-benefit-icon {
background: #FCE7F3;
color: var(--hire-pink);
}

.hire-benefit:nth-of-type(3) .hire-benefit-icon {
background: #CFFAFE;
color: #0891B2;
}

.hire-benefit strong {
display: block;
color: #344054;
font-size: 11px;
margin-bottom: 5px;
}

.hire-benefit p {
color: #8490A1;
font-size: 10px;
line-height: 1.75;
margin: 0;
}

.hire-aside-note {
border: 1px solid #E9D5FF;
background: linear-gradient(135deg, #FAF5FF, #FDF2F8);
color: #6B5B85;
border-radius: 13px;
padding: 17px;
font-size: 11px;
line-height: 1.8;
}

.hire-aside-note svg { color: var(--hire-purple); }

.hire-captcha {
display: flex;
justify-content: flex-start;
overflow: hidden;
margin: 20px 0;
}

.hire-submit-bar {
position: sticky;
bottom: 12px;
z-index: 5;
margin-top: 2px;
padding: 17px 20px;
border: 1px solid #E9D5FF;
border-radius: 14px;
background: rgba(255,255,255,.97);
backdrop-filter: blur(14px);
box-shadow: 0 10px 35px rgba(44,24,75,.10);
display: flex;
justify-content: space-between;
align-items: center;
gap: 15px;
}

.hire-submit-bar strong {
display: block;
color: #20243A;
font-size: 13px;
margin-bottom: 5px;
}

.hire-submit-bar small {
color: #8993A4;
font-size: 10px;
}

.hire-submit-button {
display: inline-flex;
justify-content: center;
align-items: center;
gap: 9px;
border: 0;
background: linear-gradient(110deg, #7C3AED, #EC4899);
color: white;
border-radius: 10px;
padding: 14px 21px;
min-height: 47px;
font-size: 12px;
font-weight: 750;
cursor: pointer;
box-shadow: 0 6px 18px rgba(124,58,237,.20);
transition: transform .2s, box-shadow .2s;
}

.hire-submit-button:hover:not(:disabled) {
transform: translateY(-2px);
box-shadow: 0 10px 24px rgba(124,58,237,.28);
}

.hire-submit-button:disabled {
opacity: .55;
cursor: not-allowed;
box-shadow: none;
}

.hire-error {
background: #FFF1F2;
border: 1px solid #FECDD3;
color: #BE123C;
border-radius: 10px;
padding: 13px 15px;
font-size: 12px;
margin: 12px 0;
}

.hire-success-wrap {
max-width: 700px;
margin: 65px auto;
text-align: center;
background: white;
border: 1px solid var(--hire-border);
border-radius: 22px;
padding: 50px 35px;
box-shadow: 0 18px 55px rgba(17,24,39,.07);
}

.hire-success-icon {
width: 76px;
height: 76px;
margin: 0 auto 23px;
display: grid;
place-items: center;
background: linear-gradient(135deg, #F3E8FF, #FCE7F3);
color: var(--hire-purple);
border-radius: 22px;
}

.hire-success-wrap h1 {
font-size: 29px;
color: #17112F;
letter-spacing: -.8px;
margin: 23px 0 14px;
font-weight: 800;
}

.hire-success-wrap p {
color: #758398;
font-size: 13px;
line-height: 1.9;
}

.hire-success-email {
display: inline-flex;
align-items: center;
gap: 9px;
padding: 13px 17px;
background: #F5F3FF;
color: var(--hire-purple);
border: 1px solid #E9D5FF;
border-radius: 10px;
font-size: 12px;
font-weight: 700;
margin: 13px 0;
overflow-wrap: anywhere;
}

.hire-success-button {
display: inline-flex;
align-items: center;
justify-content: center;
gap: 8px;
background: linear-gradient(110deg, #7C3AED, #EC4899);
color: white;
border-radius: 10px;
padding: 14px 21px;
font-size: 12px;
font-weight: 750;
margin-top: 17px;
}

.hire-bottom {
margin-top: 55px;
padding: 31px;
background: linear-gradient(115deg, #17112F, #30205D 65%, #173D57);
border-radius: 18px;
color: white;
display: flex;
justify-content: space-between;
align-items: center;
gap: 22px;
position: relative;
overflow: hidden;
}

.hire-bottom h3 {
font-size: 19px;
margin: 0 0 9px;
font-weight: 800;
}

.hire-bottom p {
font-size: 12px;
color: #D1D5E5;
line-height: 1.8;
margin: 0;
}

.hire-bottom a {
display: inline-flex;
align-items: center;
gap: 8px;
color: white;
background: linear-gradient(110deg, #7C3AED, #EC4899);
border-radius: 9px;
padding: 13px 17px;
white-space: nowrap;
font-size: 11px;
font-weight: 750;
transition: transform .2s;
}

.hire-bottom a:hover { transform: translateY(-2px); }

@media(max-width: 900px) {
.hire-hero {
grid-template-columns: 1fr;
padding: 42px;
}

.hire-hero-visual { display: none; }

.hire-form-layout {
grid-template-columns: minmax(0, 1fr) 260px;
}
}

@media(max-width: 700px) {
.hire-form-layout { grid-template-columns: 1fr; }

.hire-aside {
position: static;
grid-template-columns: repeat(2, minmax(0,1fr));
}

.hire-aside-note { grid-column: 1 / -1; }
}

@media(max-width: 600px) {
.hire-premium { padding: 18px 13px 45px; }

.hire-hero {
padding: 30px 23px;
border-radius: 17px;
}

.hire-hero h1 {
font-size: 36px;
letter-spacing: -1.2px;
}

.hire-hero-copy { font-size: 13px; }

.hire-hero-actions { flex-direction: column; align-items: flex-start; }

.hire-trust-row {
grid-template-columns: 1fr;
gap: 9px;
margin-bottom: 42px;
}

.hire-trust-item { padding: 14px; }

.hire-intro { margin-bottom: 27px; }

.hire-intro h2 { font-size: 26px; }

.hire-grid-two {
grid-template-columns: 1fr;
gap: 0;
}

.hire-form-card { padding: 21px 17px; }

.hire-aside { grid-template-columns: 1fr; }

.hire-aside-note { grid-column: auto; }

.hire-submit-bar {
align-items: stretch;
flex-direction: column;
}

.hire-submit-button { width: 100%; }

.hire-bottom {
align-items: flex-start;
flex-direction: column;
padding: 24px;
}

.hire-success-wrap { padding: 35px 20px; }
}

@media(prefers-reduced-motion: reduce) {
.hire-premium *,
.hire-premium *::before,
.hire-premium *::after {
scroll-behavior: auto !important;
transition-duration: .01ms !important;
animation-duration: .01ms !important;
}
}
</CodeBlock>
}
`

function Section({ icon: Icon, title, description, children }) {
  return (
    <section className="hire-form-card">
      <div className="hire-section-head">
        <div className="hire-section-icon">
          <Icon size={20} />
        </div>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
      {children}
    </section>
  )
}

function Field({ label, required, hint, children }) {
  return (
    <div className="hire-field">
      <label>
        {label}{required && <span> *</span>}
      </label>
      {children}
      {hint && <small className="hire-field-hint">{hint}</small>}
    </div>
  )
}

export default function Hire() {
  const [skills, setSkills] = useState([])
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaKey, setCaptchaKey] = useState(0)

  useEffect(() => {
    listAllSkills()
      .then((r) => setSkills(r.data.skills || []))
      .catch(() => {})
  }, [])

  const set = (key) => (e) => {
    setForm((previous) => ({
      ...previous,
      [key]: e.target.value,
    }))
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')

    if (!captchaToken) {
      setError('Please complete the security verification.')
      return
    }

    setSubmitting(true)

    try {
      await submitHireRequestForVerification({
        ...form,
        turnstile_token: captchaToken,
      })

      setSuccess(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError(
        err?.response?.data?.error || 'Failed to submit. Please try again.'
      )

      setCaptchaToken('')
      setCaptchaKey((key) => key + 1)
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="hire-premium">
        <style>{css}</style>

        <div className="hire-success-wrap">
          <div className="hire-success-icon">
            <Mail size={34} />
          </div>

          <div className="hire-eyebrow" style={{
            background: '#edf4ff',
            borderColor: '#dce8fa',
            color: '#315da8',
          }}>
            <CheckCircle2 size={13} />
            Request received
          </div>

          <h1>One last step: verify your email</h1>

          <p>
            Thank you for considering TEKVITO for your hiring needs.
            We've sent a verification link to the email address below.
          </p>

          <div className="hire-success-email">
            <Mail size={16} />
            {form.contact_email}
          </div>

          <p>
            Please open the email and click the verification link.
            Your hiring request will reach our recruitment team after
            your email address has been verified.
          </p>

          <p style={{ fontSize: 11 }}>
            If you don't see the message, check your spam or junk folder.
          </p>

          <Link to="/jobs" className="hire-success-button">
            Explore opportunities <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="hire-premium">
      <style>{css}</style>

      <Link to="/" className="hire-back">
        <ArrowLeft size={15} />
        Back to home
      </Link>

      <header className="hire-hero">
        <div>
          <div className="hire-eyebrow">
            <Sparkles size={13} />
            TEKVITO · Employer Solutions
          </div>

          <h1>
            The right talent.
            <br />
            <span>The right opportunity.</span>
          </h1>

          <p className="hire-hero-copy">
            Great teams start with great people. Tell us about your hiring
            goals and let TEKVITO help connect your organization with
            technology professionals through our recruitment network.
          </p>

          <div className="hire-hero-actions">
            <a href="#hire-request" className="hire-hero-button">
              Start your hiring request
              <ArrowRight size={16} />
            </a>

            <a href="#our-approach" className="hire-hero-secondary">
              Discover our approach
              <ChevronRight size={15} />
            </a>
          </div>
        </div>

        <div className="hire-hero-visual">
          <div className="hire-visual-card">
            <div className="hire-visual-icon">
              <Globe2 size={26} />
            </div>
            <h3>Talent without borders.</h3>
            <p>
              Connecting organizations with technology talent through
              professional staffing and recruitment services.
            </p>
            <div className="hire-visual-divider" />
            <div className="hire-visual-tags">
              <span>IT Staffing</span>
              <span>Recruitment</span>
              <span>Global Talent</span>
            </div>
          </div>
        </div>
      </header>

      <div className="hire-trust-row">
        <div className="hire-trust-item">
          <div className="hire-trust-icon"><Globe2 size={19} /></div>
          <div>
            <strong>International Reach</strong>
            <small>Talent sourcing across markets</small>
          </div>
        </div>

        <div className="hire-trust-item">
          <div className="hire-trust-icon"><Users size={19} /></div>
          <div>
            <strong>Recruitment Network</strong>
            <small>Connections with talent partners</small>
          </div>
        </div>

        <div className="hire-trust-item">
          <div className="hire-trust-icon"><ShieldCheck size={19} /></div>
          <div>
            <strong>Professional Process</strong>
            <small>Structured hiring coordination</small>
          </div>
        </div>
      </div>

      <div id="our-approach" className="hire-intro">
        <h2>Let's build your next great team.</h2>
        <p>
          Whether you need one specialist or support with a wider hiring
          requirement, share your needs with us. Our team will review your
          request and discuss the next steps with you.
        </p>
      </div>

      <div id="hire-request" className="hire-form-layout">
        <form className="hire-form-main" onSubmit={submit}>
          <Section
            icon={Building2}
            title="Your Organization"
            description="Tell us who we will be working with."
          >
            <div className="hire-grid-two">
              <Field label="Your full name" required>
                <input
                  className="hire-input"
                  value={form.contact_name}
                  onChange={set('contact_name')}
                  placeholder="Enter your name"
                  required
                />
              </Field>

              <Field label="Work email address" required>
                <input
                  className="hire-input"
                  type="email"
                  value={form.contact_email}
                  onChange={set('contact_email')}
                  placeholder="name@company.com"
                  required
                />
              </Field>
            </div>

            <div className="hire-grid-two">
              <Field label="Phone number" hint="Optional">
                <input
                  className="hire-input"
                  value={form.contact_phone}
                  onChange={set('contact_phone')}
                  placeholder="Include country code"
                />
              </Field>

              <Field label="Company / Organization" required>
                <input
                  className="hire-input"
                  value={form.company_name}
                  onChange={set('company_name')}
                  placeholder="Your company name"
                  required
                />
              </Field>
            </div>
          </Section>

          <Section
            icon={BriefcaseBusiness}
            title="Your Hiring Requirement"
            description="Describe the role and the professional you need."
          >
            <Field label="Position / Job title" required>
              <input
                className="hire-input"
                value={form.job_title}
                onChange={set('job_title')}
                placeholder="e.g. Senior Software Engineer"
                required
              />
            </Field>

            <Field label="Job description" required hint="Include the role, responsibilities and experience you are looking for.">
              <textarea
                className="hire-textarea"
                rows={6}
                value={form.job_description}
                onChange={set('job_description')}
                placeholder="Describe the opportunity, key responsibilities, experience level and any important details..."
                required
              />
            </Field>

            <Field label="Required technical skills" hint="Separate skills with commas.">
              <input
                className="hire-input"
                list="tekvito-skills"
                value={form.required_skills}
                onChange={set('required_skills')}
                placeholder="e.g. React, Java, Python, AWS, DevOps"
              />
              <datalist id="tekvito-skills">
                {skills.map((skill, index) => (
                  <option
                    key={skill.id || index}
                    value={skill.name || skill}
                  />
                ))}
              </datalist>
            </Field>
          </Section>

          <Section
            icon={MapPin}
            title="Location & Engagement"
            description="Where is the position based?"
          >
            <div className="hire-grid-two">
              <Field label="City / Location">
                <input
                  className="hire-input"
                  value={form.location}
                  onChange={set('location')}
                  placeholder="e.g. London, Tokyo, New York"
                />
              </Field>

              <Field label="Country code" hint="Two-letter country code, e.g. US, JP, GB.">
                <input
                  className="hire-input"
                  value={form.country}
                  onChange={set('country')}
                  maxLength={2}
                  placeholder="e.g. US"
                />
              </Field>
            </div>

            <div className="hire-grid-two">
              <Field label="Budget / Salary range">
                <input
                  className="hire-input"
                  value={form.budget}
                  onChange={set('budget')}
                  placeholder="e.g. USD 60k–90k / year"
                />
              </Field>

              <Field label="Hiring timeline">
                <select
                  className="hire-select"
                  value={form.timeline}
                  onChange={set('timeline')}
                >
                  <option value="asap">As soon as possible</option>
                  <option value="1_2_weeks">Within 1–2 weeks</option>
                  <option value="1_month">Within a month</option>
                  <option value="flexible">Flexible</option>
                </select>
              </Field>
            </div>

            <Field label="Preferred contact method">
              <select
                className="hire-select"
                value={form.preferred_contact}
                onChange={set('preferred_contact')}
              >
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="either">Either email or phone</option>
              </select>
            </Field>
          </Section>

          <Section
            icon={ShieldCheck}
            title="Security Verification"
            description="Verify your request before it reaches our team."
          >
            <div className="hire-captcha">
              <Turnstile
                key={captchaKey}
                siteKey={SITE_KEY}
                onSuccess={(token) => {
                  setCaptchaToken(token)
                  setError('')
                }}
                onExpire={() => setCaptchaToken('')}
                onError={() => {
                  setCaptchaToken('')
                  setError('Security verification failed. Please try again.')
                }}
              />
            </div>

            {error && (
              <div className="hire-error">{error}</div>
            )}

            <small className="hire-field-hint">
              Your information is used to review and respond to your hiring request.
              No employer account or password is required.
            </small>
          </Section>

          <div className="hire-submit-bar">
            <div>
              <strong>Ready to connect with TEKVITO?</strong>
              <small>You'll receive an email to verify your address.</small>
            </div>

            <button
              type="submit"
              className="hire-submit-button"
              disabled={submitting || !captchaToken}
            >
              {submitting ? 'Sending request...' : 'Submit Hiring Request'}
              {!submitting && <Send size={15} />}
            </button>
          </div>
        </form>

        <aside className="hire-aside">
          <div className="hire-aside-card">
            <h3>Why work with TEKVITO?</h3>

            <div className="hire-benefit">
              <div className="hire-benefit-icon"><Search size={15} /></div>
              <div>
                <strong>Focused Talent Sourcing</strong>
                <p>Recruitment support aligned with your technical requirements.</p>
              </div>
            </div>

            <div className="hire-benefit">
              <div className="hire-benefit-icon"><Handshake size={15} /></div>
              <div>
                <strong>Recruitment Partnerships</strong>
                <p>Coordination with clients and recruitment partners.</p>
              </div>
            </div>

            <div className="hire-benefit">
              <div className="hire-benefit-icon"><Target size={15} /></div>
              <div>
                <strong>Requirement Driven</strong>
                <p>We start by understanding your role, skills and hiring goals.</p>
              </div>
            </div>

            <div className="hire-benefit">
              <div className="hire-benefit-icon"><FileCheck2 size={15} /></div>
              <div>
                <strong>Structured Process</strong>
                <p>Your request is reviewed before the next recruitment steps.</p>
              </div>
            </div>
          </div>

          <div className="hire-aside-card">
            <h3>How it works</h3>

            <div className="hire-benefit">
              <div className="hire-benefit-icon">1</div>
              <div>
                <strong>Share your requirement</strong>
                <p>Tell us about your company and the position.</p>
              </div>
            </div>

            <div className="hire-benefit">
              <div className="hire-benefit-icon">2</div>
              <div>
                <strong>Verify your email</strong>
                <p>Confirm your email address through our verification link.</p>
              </div>
            </div>

            <div className="hire-benefit">
              <div className="hire-benefit-icon">3</div>
              <div>
                <strong>Our team reviews it</strong>
                <p>We review your hiring needs and follow up with you.</p>
              </div>
            </div>
          </div>

          <div className="hire-aside-note">
            <ShieldCheck
              size={17}
              style={{ verticalAlign: 'middle', marginRight: 7 }}
            />
            <strong>Your information matters.</strong>
            <br />
            Your hiring request is handled through our verification process.
            No account registration is required.
          </div>
        </aside>
      </div>

      <div className="hire-bottom">
        <div>
          <h3>Let's make your next hire count.</h3>
          <p>
            Tell us what your organization needs. Start a conversation
            with TEKVITO's recruitment team.
          </p>
        </div>

        <a href="#hire-request">
          Start a hiring request <ArrowRight size={14} style={{ verticalAlign: 'middle' }} />
        </a>
      </div>
    </div>
  )
}
