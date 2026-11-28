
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
.hire-premium {
  --hire-navy: #101d35;
  --hire-blue: #315da8;
  --hire-text: #172033;
  --hire-muted: #718096;
  color: var(--hire-text);
  max-width: 1180px;
  margin: 0 auto;
  padding: 26px 20px 70px;
}
.hire-premium * { box-sizing: border-box; }
.hire-premium a { text-decoration: none; }
.hire-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #66758c;
  font-size: 13px;
  font-weight: 650;
  margin-bottom: 22px;
}
.hire-hero {
  position: relative;
  overflow: hidden;
  border-radius: 22px;
  padding: 48px;
  color: white;
  background: linear-gradient(118deg, #101d35 0%, #172e50 57%, #28528b 100%);
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(230px, .6fr);
  gap: 30px;
  align-items: center;
  isolation: isolate;
}
.hire-hero:before {
  content: "";
  position: absolute;
  width: 390px;
  height: 390px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,.09);
  right: -100px;
  top: -190px;
  box-shadow: 0 0 0 45px rgba(255,255,255,.025), 0 0 0 90px rgba(255,255,255,.02);
  z-index: -1;
}
.hire-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid rgba(255,255,255,.19);
  background: rgba(255,255,255,.09);
  border-radius: 30px;
  padding: 8px 13px;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 1.1px;
  text-transform: uppercase;
  color: #dbeafe;
}
.hire-hero h1 {
  font-size: clamp(30px, 4.4vw, 48px);
  line-height: 1.12;
  letter-spacing: -1.7px;
  margin: 23px 0 17px;
  font-weight: 800;
  max-width: 680px;
}
.hire-hero h1 span { color: #8ebaff; }
.hire-hero-copy {
  max-width: 620px;
  color: #c6d3e6;
  font-size: 15px;
  line-height: 1.85;
  margin: 0;
}
.hire-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 27px;
}
.hire-hero-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  background: white;
  color: #172d4f;
  padding: 13px 18px;
  border-radius: 9px;
  font-size: 13px;
  font-weight: 750;
}
.hire-hero-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #e0eaff;
  padding: 13px 10px;
  font-size: 13px;
  font-weight: 650;
}
.hire-hero-visual {
  display: grid;
  place-items: center;
  min-height: 235px;
}
.hire-visual-card {
  width: min(100%, 260px);
  padding: 23px;
  border: 1px solid rgba(255,255,255,.19);
  border-radius: 18px;
  background: rgba(255,255,255,.09);
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 60px rgba(0,0,0,.14);
}
.hire-visual-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: rgba(142,186,255,.17);
  color: #b9d5ff;
}
.hire-visual-card h3 {
  color: white;
  font-size: 17px;
  margin: 18px 0 8px;
}
.hire-visual-card p {
  color: #c6d3e6;
  font-size: 12px;
  line-height: 1.7;
  margin: 0;
}
.hire-visual-divider {
  height: 1px;
  background: rgba(255,255,255,.15);
  margin: 19px 0;
}
.hire-visual-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.hire-visual-tags span {
  background: rgba(255,255,255,.1);
  color: #e1edff;
  padding: 6px 9px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 650;
}
.hire-trust-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 19px 0 45px;
}
.hire-trust-item {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 17px;
  background: white;
  border: 1px solid #e8edf4;
  border-radius: 13px;
}
.hire-trust-icon {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: #edf3ff;
  color: #315da8;
  border-radius: 11px;
}
.hire-trust-item strong {
  display: block;
  font-size: 12px;
  color: #26344a;
  margin-bottom: 4px;
}
.hire-trust-item small {
  color: #8290a4;
  font-size: 11px;
}
.hire-intro {
  text-align: center;
  max-width: 670px;
  margin: 0 auto 30px;
}
.hire-intro h2 {
  font-size: clamp(24px, 3vw, 32px);
  letter-spacing: -.8px;
  color: #17243a;
  margin: 0 0 10px;
}
.hire-intro p {
  font-size: 13px;
  line-height: 1.8;
  color: #7b8798;
  margin: 0;
}
.hire-form-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 285px;
  align-items: start;
  gap: 22px;
}
.hire-form-main {
  display: grid;
  gap: 18px;
  min-width: 0;
}
.hire-form-card {
  background: white;
  border: 1px solid #e6ebf2;
  border-radius: 16px;
  padding: 27px;
  box-shadow: 0 4px 18px rgba(16,29,53,.035);
}
.hire-section-head {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 24px;
}
.hire-section-icon {
  width: 43px;
  height: 43px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: #eff4ff;
  color: #315da8;
  flex-shrink: 0;
}
.hire-section-head h3 {
  font-size: 16px;
  font-weight: 750;
  margin: 0 0 5px;
  color: #24334a;
}
.hire-section-head p {
  font-size: 11px;
  margin: 0;
  color: #8a96a8;
}
.hire-grid-two {
  display: grid;
  grid-template-columns: repeat(2, minmax(0,1fr));
  gap: 16px;
}
.hire-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  margin-bottom: 17px;
}
.hire-field:last-child { margin-bottom: 0; }
.hire-field label {
  font-size: 12px;
  color: #3b485d;
  font-weight: 700;
}
.hire-field label span { color: #d64c55; }
.hire-input, .hire-textarea, .hire-select {
  width: 100%;
  min-height: 45px;
  border: 1px solid #dce3ed;
  background: #fff;
  color: #24334a;
  border-radius: 9px;
  padding: 11px 13px;
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color .18s, box-shadow .18s;
}
.hire-input:focus, .hire-textarea:focus, .hire-select:focus {
  border-color: #6288cb;
  box-shadow: 0 0 0 3px rgba(75,119,190,.1);
}
.hire-input::placeholder, .hire-textarea::placeholder { color: #a5afbd; }
.hire-textarea {
  min-height: 125px;
  resize: vertical;
  line-height: 1.7;
}
.hire-field-hint {
  font-size: 10px;
  line-height: 1.5;
  color: #919dad;
}
.hire-aside {
  position: sticky;
  top: 18px;
  display: grid;
  gap: 15px;
}
.hire-aside-card {
  background: white;
  border: 1px solid #e6ebf2;
  border-radius: 15px;
  padding: 21px;
}
.hire-aside-card h3 {
  font-size: 14px;
  color: #29384e;
  margin: 0 0 17px;
}
.hire-benefit {
  display: flex;
  gap: 11px;
  margin-bottom: 17px;
}
.hire-benefit:last-child { margin-bottom: 0; }
.hire-benefit-icon {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: #eff4ff;
  color: #315da8;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.hire-benefit strong {
  display: block;
  color: #344258;
  font-size: 11px;
  margin-bottom: 4px;
}
.hire-benefit p {
  color: #8290a1;
  font-size: 10px;
  line-height: 1.65;
  margin: 0;
}
.hire-aside-note {
  border: 1px solid #dfe9fa;
  background: #f4f7fd;
  color: #60718c;
  border-radius: 12px;
  padding: 15px;
  font-size: 11px;
  line-height: 1.7;
}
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
  margin-top: 20px;
  padding: 14px 18px;
  border: 1px solid #e5eaf1;
  border-radius: 13px;
  background: rgba(255,255,255,.96);
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 28px rgba(16,29,53,.09);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}
.hire-submit-bar strong {
  display: block;
  color: #26344a;
  font-size: 12px;
  margin-bottom: 4px;
}
.hire-submit-bar small {
  color: #8994a4;
  font-size: 10px;
}
.hire-submit-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
  border: 0;
  background: #244b91;
  color: white;
  border-radius: 9px;
  padding: 13px 19px;
  min-height: 45px;
  font-size: 12px;
  font-weight: 750;
  cursor: pointer;
}
.hire-submit-button:disabled {
  opacity: .55;
  cursor: not-allowed;
}
.hire-error {
  background: #fff1f1;
  border: 1px solid #ffd5d5;
  color: #b42318;
  border-radius: 9px;
  padding: 12px 14px;
  font-size: 12px;
  margin: 12px 0;
}
.hire-success-wrap {
  max-width: 680px;
  margin: 55px auto;
  text-align: center;
  background: white;
  border: 1px solid #e5eaf1;
  border-radius: 22px;
  padding: 45px 30px;
  box-shadow: 0 15px 50px rgba(16,29,53,.07);
}
.hire-success-icon {
  width: 72px;
  height: 72px;
  margin: 0 auto 22px;
  display: grid;
  place-items: center;
  background: #eaf8f0;
  color: #20965b;
  border-radius: 22px;
}
.hire-success-wrap h1 {
  font-size: 28px;
  color: #17243a;
  letter-spacing: -.7px;
  margin: 0 0 13px;
}
.hire-success-wrap p {
  color: #758398;
  font-size: 13px;
  line-height: 1.8;
}
.hire-success-email {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 12px 16px;
  background: #f2f6fd;
  color: #315da8;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  margin: 12px 0;
  overflow-wrap: anywhere;
}
.hire-success-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #244b91;
  color: white;
  border-radius: 9px;
  padding: 13px 20px;
  font-size: 12px;
  font-weight: 700;
  margin-top: 16px;
}
.hire-bottom {
  margin-top: 48px;
  padding: 25px;
  background: #111f38;
  border-radius: 16px;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}
.hire-bottom h3 {
  font-size: 16px;
  margin: 0 0 7px;
}
.hire-bottom p {
  font-size: 11px;
  color: #bdcbe0;
  line-height: 1.7;
  margin: 0;
}
.hire-bottom a {
  color: #17345e;
  background: white;
  border-radius: 8px;
  padding: 12px 15px;
  white-space: nowrap;
  font-size: 11px;
  font-weight: 750;
}
@media(max-width: 850px) {
  .hire-hero { grid-template-columns: 1fr; padding: 35px; }
  .hire-hero-visual { display: none; }
  .hire-form-layout { grid-template-columns: 1fr; }
  .hire-aside { position: static; grid-template-columns: repeat(2,1fr); }
  .hire-aside-note { grid-column: 1 / -1; }
}
@media(max-width: 600px) {
  .hire-premium { padding: 18px 13px 45px; }
  .hire-hero { padding: 27px 22px; border-radius: 16px; }
  .hire-hero h1 { letter-spacing: -1px; }
  .hire-trust-row { grid-template-columns: 1fr; gap: 8px; margin-bottom: 35px; }
  .hire-trust-item { padding: 12px; }
  .hire-grid-two { grid-template-columns: 1fr; gap: 0; }
  .hire-form-card { padding: 19px 16px; }
  .hire-aside { grid-template-columns: 1fr; }
  .hire-aside-note { grid-column: auto; }
  .hire-submit-bar { align-items: stretch; flex-direction: column; }
  .hire-submit-button { width: 100%; }
  .hire-bottom { align-items: flex-start; flex-direction: column; }
  .hire-success-wrap { padding: 35px 20px; }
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
