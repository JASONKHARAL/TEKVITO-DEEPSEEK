
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  UserRound,
  FileSearch,
  Code2,
  ShieldCheck,
  Handshake,
  Award,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react'

import { listJobs, getCategories } from '../api/jobs.js'
import { listAllSkills } from '../api/skills.js'
import JobCard from '../components/JobCard.jsx'

export default function Home() {
  const navigate = useNavigate()

  const [jobs, setJobs] = useState([])
  const [categories, setCategories] = useState([])
  const [skills, setSkills] = useState([])
  const [stats, setStats] = useState({
    jobs: 0,
    categories: 0,
    skills: 0,
  })

  const [q, setQ] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [skillId, setSkillId] = useState('')

  useEffect(() => {
    Promise.all([
      listJobs({ per_page: 6 }),
      getCategories(),
      listAllSkills(),
    ])
      .then(([jRes, cRes, sRes]) => {
        const jobData = jRes.data.data || []
        const categoryData = cRes.data.categories || []
        const skillData = sRes.data.skills || []

        setJobs(jobData)
        setCategories(categoryData)
        setSkills(skillData)

        setStats({
          jobs: jRes.data.meta?.total || 0,
          categories: categoryData.length,
          skills: skillData.length,
        })
      })
      .catch(() => {})
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()

    const params = new URLSearchParams()

    if (q) params.set('q', q)
    if (categoryId) params.set('category_id', categoryId)
    if (skillId) params.set('skill_id', skillId)

    navigate('/jobs?' + params.toString())
  }

  const screeningSteps = [
    {
      number: '01',
      icon: UserRound,
      title: 'Candidate Registration',
      description:
        'Create your Tekvito account, upload your latest resume and complete your professional candidate profile.',
    },
    {
      number: '02',
      icon: FileSearch,
      title: 'Individual Resume Screening',
      description:
        'Our recruitment team reviews your professional experience, qualifications, skills and career background.',
    },
    {
      number: '03',
      icon: Code2,
      title: 'Technical & Professional Evaluation',
      description:
        'Suitable candidates may undergo further evaluation based on the technical and professional requirements of relevant positions.',
    },
    {
      number: '04',
      icon: ShieldCheck,
      title: 'Screening Verification',
      description:
        'Candidates who successfully complete Tekvito’s internal screening process may receive Tekvito Screened recognition.',
    },
    {
      number: '05',
      icon: Handshake,
      title: 'Employer Submission',
      description:
        'Relevant candidate profiles are presented directly to suitable hiring partners for consideration.',
    },
  ]

  const candidateBenefits = [
    'Individual professional profile review',
    'Skills and experience evaluation',
    'Consideration for relevant job opportunities',
  ]

  return (
    <div className="home-page">

      {/* ============ HERO SECTION ============ */}
      <section className="hero-section">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />

        <div className="hero-inner">

          <div className="hero-badge">
            <Sparkles size={15} style={{ marginRight: 7 }} />
            The hiring platform built for you
          </div>

          <h1 className="hero-title">
            Find your <span className="hero-gradient">dream job</span>
            <br />
            or hire top talent
          </h1>

          <p className="hero-subtitle">
            Thousands of opportunities. One beautiful place. Search, apply,
            and get hired — all in TEKVITO.
          </p>

          <form className="hero-search" onSubmit={handleSearch}>
            <div className="hero-search-row">

              <input
                type="text"
                placeholder="Search jobs, skills, companies…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="hero-search-input"
              />

              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="hero-search-select"
              >
                <option value="">All categories</option>

                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                value={skillId}
                onChange={(e) => setSkillId(e.target.value)}
                className="hero-search-select"
              >
                <option value="">Any skill</option>

                {skills.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <button type="submit" className="hero-search-btn">
                Search Jobs
              </button>

            </div>
          </form>

          <div className="hero-stats">

            <div className="hero-stat">
              <div className="hero-stat-value">{stats.jobs}+</div>
              <div className="hero-stat-label">Live Jobs</div>
            </div>

            <div className="hero-stat">
              <div className="hero-stat-value">{stats.categories}</div>
              <div className="hero-stat-label">Categories</div>
            </div>

            <div className="hero-stat">
              <div className="hero-stat-value">{stats.skills}</div>
              <div className="hero-stat-label">Skills tracked</div>
            </div>

          </div>
        </div>
      </section>


      {/* ============ TEKVITO CANDIDATE ADVANTAGE ============ */}
      <section className="home-section">

        <div
          style={{
            overflow: 'hidden',
            borderRadius: 24,
            background: '#ffffff',
            border: '1px solid #eee7f8',
            boxShadow: '0 18px 55px rgba(48, 43, 99, 0.07)',
          }}
        >

          {/* Brand gradient */}
          <div
            style={{
              height: 5,
              background:
                'linear-gradient(90deg, #7c3aed, #ec4899, #06b6d4)',
            }}
          />

          {/* Main content */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              alignItems: 'center',
              gap: 42,
              padding: 'clamp(24px, 5vw, 52px)',
            }}
          >

            {/* LEFT CONTENT */}
            <div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 9,
                  padding: '9px 15px',
                  borderRadius: 30,
                  background: '#f3e8ff',
                  color: '#6d28d9',
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: '0.7px',
                  marginBottom: 22,
                }}
              >
                <Award size={16} />
                TEKVITO CANDIDATE ADVANTAGE
              </div>

              <h2
                style={{
                  fontSize: 'clamp(30px, 4vw, 46px)',
                  lineHeight: 1.15,
                  fontWeight: 850,
                  color: '#0f0c29',
                  margin: '0 0 20px',
                }}
              >
                Get Screened.
                <br />

                <span
                  style={{
                    background:
                      'linear-gradient(90deg, #7c3aed, #ec4899)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Get Verified.
                </span>

                <br />
                Get Hired.
              </h2>

              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.85,
                  color: '#6b7280',
                  marginBottom: 27,
                }}
              >
                Your resume deserves more than a quick glance. Through
                Tekvito’s recruitment network, our team reviews candidate
                profiles, evaluates relevant qualifications and identifies
                professionals for suitable employer opportunities.
              </p>

              {/* Candidate benefits */}
              <div
                style={{
                  display: 'grid',
                  gap: 18,
                  marginBottom: 30,
                }}
              >

                {candidateBenefits.map((benefit, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 13,
                    }}
                  >
                    <div
                      style={{
                        width: 29,
                        height: 29,
                        flexShrink: 0,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#f3e8ff',
                        color: '#7c3aed',
                      }}
                    >
                      <Check size={16} strokeWidth={2.8} />
                    </div>

                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 650,
                        color: '#374151',
                      }}
                    >
                      {benefit}
                    </span>
                  </div>
                ))}

              </div>

              <Link
                to="/register"
                className="btn btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                Create Your Candidate Profile
                <ArrowRight size={17} />
              </Link>

              <p
                style={{
                  fontSize: 11,
                  lineHeight: 1.6,
                  color: '#9ca3af',
                  marginTop: 16,
                }}
              >
                Screening does not guarantee an interview or employment.
                Final hiring decisions are made by employers.
              </p>

            </div>


            {/* RIGHT IMAGE */}
            <div style={{ position: 'relative', minWidth: 0 }}>

              <div
                style={{
                  position: 'absolute',
                  inset: '8% 5%',
                  background:
                    'linear-gradient(135deg, rgba(124,58,237,0.22), rgba(236,72,153,0.18), rgba(6,182,212,0.15))',
                  filter: 'blur(35px)',
                  borderRadius: 30,
                }}
              />

              <img
                src="/images/tekvito-screen.webp"
                alt="Professional candidate screening and recruitment evaluation at Tekvito"
                loading="lazy"
                style={{
                  position: 'relative',
                  display: 'block',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  borderRadius: 20,
                  boxShadow: '0 20px 45px rgba(15, 12, 41, 0.16)',
                  border: '1px solid rgba(124, 58, 237, 0.12)',
                }}
              />

              {/* Image caption */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 13,
                  padding: '17px 18px',
                  marginTop: 17,
                  borderRadius: 14,
                  background: '#f8f5ff',
                  border: '1px solid #ede5ff',
                }}
              >

                <div
                  style={{
                    width: 43,
                    height: 43,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 12,
                    background:
                      'linear-gradient(135deg, #7c3aed, #ec4899)',
                    color: '#ffffff',
                    flexShrink: 0,
                  }}
                >
                  <ShieldCheck size={23} />
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: '#302b63',
                    }}
                  >
                    Your talent. Our attention.
                  </div>

                  <div
                    style={{
                      fontSize: 12,
                      color: '#6b7280',
                      marginTop: 3,
                    }}
                  >
                    A more considered approach to recruitment.
                  </div>
                </div>

              </div>
            </div>

          </div>


          {/* SCREENING PROCESS */}
          <div
            style={{
              padding: '38px clamp(20px, 5vw, 52px) 44px',
              background: '#faf9ff',
              borderTop: '1px solid #eee7f8',
            }}
          >

            <div
              style={{
                textAlign: 'center',
                maxWidth: 700,
                margin: '0 auto 32px',
              }}
            >
              <h3
                style={{
                  fontSize: 'clamp(23px, 3vw, 30px)',
                  fontWeight: 850,
                  color: '#0f0c29',
                  marginBottom: 10,
                }}
              >
                How the Tekvito Screening Process Works
              </h3>

              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: '#6b7280',
                  margin: 0,
                }}
              >
                A structured approach designed to understand your
                professional background and connect you with relevant
                opportunities.
              </p>
            </div>


            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
                gap: 15,
              }}
            >

              {screeningSteps.map((step) => {
                const StepIcon = step.icon

                return (
                  <div
                    key={step.number}
                    style={{
                      padding: 22,
                      borderRadius: 16,
                      background: '#ffffff',
                      border: '1px solid #eee7f8',
                      boxShadow: '0 5px 18px rgba(48,43,99,0.035)',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                  >

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 19,
                      }}
                    >

                      <div
                        style={{
                          width: 45,
                          height: 45,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: 13,
                          background: '#f3e8ff',
                          color: '#7c3aed',
                        }}
                      >
                        <StepIcon size={23} strokeWidth={1.8} />
                      </div>

                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 850,
                          color: '#7c3aed',
                          letterSpacing: '0.6px',
                        }}
                      >
                        STEP {step.number}
                      </span>

                    </div>

                    <h4
                      style={{
                        fontSize: 15,
                        fontWeight: 800,
                        lineHeight: 1.4,
                        color: '#1f2937',
                        marginBottom: 10,
                      }}
                    >
                      {step.title}
                    </h4>

                    <p
                      style={{
                        fontSize: 12,
                        lineHeight: 1.75,
                        color: '#6b7280',
                        margin: 0,
                      }}
                    >
                      {step.description}
                    </p>

                  </div>
                )
              })}

            </div>
          </div>


          {/* SCREENING RECOGNITION */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 17,
              flexWrap: 'wrap',
              padding: '23px clamp(20px, 5vw, 52px)',
              background: '#ffffff',
              borderTop: '1px solid #eee7f8',
            }}
          >

            <div
              style={{
                width: 49,
                height: 49,
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#ecfdf5',
                color: '#059669',
                flexShrink: 0,
              }}
            >
              <Award size={25} strokeWidth={1.8} />
            </div>

            <div style={{ flex: '1 1 250px' }}>

              <h4
                style={{
                  fontSize: 15,
                  fontWeight: 850,
                  color: '#1f2937',
                  margin: '0 0 5px',
                }}
              >
                Tekvito Screened Candidate
              </h4>

              <p
                style={{
                  fontSize: 12,
                  lineHeight: 1.65,
                  color: '#6b7280',
                  margin: 0,
                }}
              >
                Recognition for candidates who successfully complete
                Tekvito’s internal screening process. It helps hiring
                partners identify profiles reviewed by our recruitment team.
              </p>

            </div>

            <span
              style={{
                padding: '9px 14px',
                borderRadius: 30,
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                color: '#047857',
                fontWeight: 800,
                fontSize: 11,
                whiteSpace: 'nowrap',
              }}
            >
              INTERNAL SCREENING
            </span>

          </div>

        </div>
      </section>


      {/* ============ TRENDING CATEGORIES ============ */}
      {categories.length > 0 && (
        <section className="home-section">

          <div className="home-section-header">
            <h2>Browse by category</h2>
            <Link to="/jobs" className="muted">
              View all →
            </Link>
          </div>

          <div className="category-chips">
            {categories.slice(0, 8).map((c) => (
              <Link
                key={c.id}
                to={`/jobs?category_id=${c.id}`}
                className="category-chip"
              >
                {c.name}
              </Link>
            ))}
          </div>

        </section>
      )}


      {/* ============ LATEST JOBS ============ */}
      {jobs.length > 0 && (
        <section className="home-section">

          <div className="home-section-header">
            <h2>Latest jobs</h2>
            <Link to="/jobs" className="muted">
              View all →
            </Link>
          </div>

          <div className="job-grid">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/jobs" className="btn btn-secondary">
              Browse all jobs
            </Link>
          </div>

        </section>
      )}


      {/* ============ EMPLOYER CTA ============ */}
      <section className="home-cta">

        <h2>Hiring? Post a job in minutes.</h2>

        <p>
          Reach thousands of qualified candidates. Free to start.
        </p>

        <Link to="/register" className="btn btn-primary">
          Get started
        </Link>

      </section>

    </div>
  )
}
