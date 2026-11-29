
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, MapPin, BriefcaseBusiness, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
import { listJobs, getCategories } from '../api/jobs.js'
import { listAllSkills } from '../api/skills.js'
import JobCard from '../components/JobCard.jsx'

export default function Jobs() {
  const [searchParams] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [categories, setCategories] = useState([])
  const [skills, setSkills] = useState([])
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [filters, setFilters] = useState({
    q: searchParams.get('q') || '',
    category_id: searchParams.get('category_id') || '',
    country: searchParams.get('country') || '',
    skill_id: searchParams.get('skill_id') || '',
    page: 1,
  })

  useEffect(() => {
    Promise.all([getCategories(), listAllSkills()])
      .then(([cRes, sRes]) => {
        setCategories(cRes.data.categories || [])
        setSkills(sRes.data.skills || [])
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    setError('')

    const params = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v !== '')
    )

    listJobs(params)
      .then((res) => {
        setJobs(res.data.data || [])
        setMeta(res.data.meta)
      })
      .catch((err) =>
        setError(err?.response?.data?.error || 'Failed to load jobs')
      )
      .finally(() => setLoading(false))
  }, [filters])

  const update = (key, value) => {
    setFilters((f) => ({ ...f, [key]: value, page: 1 }))
  }

  const clearFilters = () => {
    setFilters({
      q: '',
      category_id: '',
      country: '',
      skill_id: '',
      page: 1,
    })
  }

  return (
    <div className="jobs-page">
      <style>{`
        .jobs-page {
          --jobs-purple: #7C3AED;
          --jobs-pink: #EC4899;
          --jobs-cyan: #06B6D4;
          --jobs-dark: #111827;
          --jobs-muted: #64748B;
          --jobs-border: #E2E8F0;
          --jobs-bg: #F8FAFC;
          min-height: 100vh;
          padding-bottom: 70px;
          background: var(--jobs-bg);
          color: var(--jobs-dark);
        }

        .jobs-hero {
          position: relative;
          overflow: hidden;
          padding: 76px 24px 85px;
          color: white;
          text-align: center;
          background: linear-gradient(120deg, #17102f 0%, #30205c 52%, #172b55 100%);
        }

        .jobs-hero::before,
        .jobs-hero::after {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(90px);
          opacity: .35;
          pointer-events: none;
        }

        .jobs-hero::before {
          background: var(--jobs-pink);
          top: -170px;
          left: 8%;
        }

        .jobs-hero::after {
          background: var(--jobs-cyan);
          bottom: -210px;
          right: 8%;
        }

        .jobs-hero-content {
          position: relative;
          z-index: 1;
          max-width: 850px;
          margin: auto;
        }

        .jobs-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 15px;
          margin-bottom: 20px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 30px;
          background: rgba(255,255,255,.09);
          color: #E9D5FF;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: .7px;
        }

        .jobs-hero h1 {
          margin: 0;
          color: #fff;
          font-size: clamp(34px, 5vw, 54px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -1.5px;
        }

        .jobs-hero h1 span {
          background: linear-gradient(90deg, #D8B4FE, #F9A8D4, #67E8F9);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .jobs-hero p {
          max-width: 620px;
          margin: 18px auto 0;
          color: #DDD6FE;
          font-size: 16px;
          line-height: 1.7;
        }

        .jobs-main {
          position: relative;
          z-index: 2;
          width: min(1200px, calc(100% - 40px));
          margin: -35px auto 0;
        }

        .jobs-filter-panel {
          padding: 24px;
          border: 1px solid rgba(226,232,240,.9);
          border-radius: 18px;
          background: #fff;
          box-shadow: 0 15px 45px rgba(30, 27, 75, .09);
        }

        .jobs-filter-heading {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 18px;
          color: var(--jobs-dark);
          font-size: 16px;
          font-weight: 750;
        }

        .jobs-filter-heading svg {
          color: var(--jobs-purple);
        }

        .jobs-filter-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 12px;
        }

        .jobs-input-wrap {
          position: relative;
          min-width: 0;
        }

        .jobs-input-wrap svg {
          position: absolute;
          top: 50%;
          left: 13px;
          width: 17px;
          height: 17px;
          color: var(--jobs-purple);
          transform: translateY(-50%);
          pointer-events: none;
        }

        .jobs-input-wrap input,
        .jobs-input-wrap select {
          box-sizing: border-box;
          width: 100%;
          height: 48px;
          padding: 0 13px 0 40px;
          border: 1px solid var(--jobs-border);
          border-radius: 10px;
          outline: none;
          background: #fff;
          color: var(--jobs-dark);
          font: inherit;
          font-size: 14px;
          transition: border-color .2s, box-shadow .2s;
        }

        .jobs-input-wrap input:focus,
        .jobs-input-wrap select:focus {
          border-color: var(--jobs-purple);
          box-shadow: 0 0 0 3px rgba(124,58,237,.11);
        }

        .jobs-input-wrap input::placeholder {
          color: #94A3B8;
        }

        .jobs-results-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin: 36px 0 20px;
        }

        .jobs-results-heading h2 {
          margin: 0;
          color: var(--jobs-dark);
          font-size: 23px;
          font-weight: 800;
        }

        .jobs-results-heading p {
          margin: 5px 0 0;
          color: var(--jobs-muted);
          font-size: 14px;
        }

        .jobs-clear-btn {
          padding: 9px 15px;
          border: 1px solid #DDD6FE;
          border-radius: 9px;
          background: #F5F3FF;
          color: var(--jobs-purple);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .jobs-clear-btn:hover {
          border-color: var(--jobs-purple);
          background: #EDE9FE;
        }

        .jobs-page .job-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .jobs-page .error {
          padding: 16px;
          border: 1px solid #FECACA;
          border-radius: 12px;
          background: #FEF2F2;
          color: #B91C1C;
        }

        .jobs-empty {
          padding: 45px 20px;
          border: 1px dashed #C4B5FD;
          border-radius: 16px;
          background: #fff;
          text-align: center;
        }

        .jobs-empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 55px;
          height: 55px;
          margin: 0 auto 15px;
          border-radius: 16px;
          background: linear-gradient(135deg, #F3E8FF, #FCE7F3);
          color: var(--jobs-purple);
        }

        .jobs-empty h3 {
          margin: 0 0 8px;
          font-size: 19px;
        }

        .jobs-empty p {
          margin: 0 0 18px;
          color: var(--jobs-muted);
          font-size: 14px;
        }

        .jobs-pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 18px;
          margin-top: 35px;
        }

        .jobs-pagination button {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 10px 17px;
          border: 1px solid #DDD6FE;
          border-radius: 9px;
          background: #fff;
          color: var(--jobs-purple);
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .jobs-pagination button:hover:not(:disabled) {
          border-color: var(--jobs-purple);
          background: #F5F3FF;
        }

        .jobs-pagination button:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .jobs-pagination span {
          color: var(--jobs-muted);
          font-size: 14px;
          font-weight: 600;
        }

        .jobs-skeleton-card {
          min-height: 180px;
          padding: 22px;
          border: 1px solid var(--jobs-border);
          border-radius: 14px;
          background: #fff;
        }

        .jobs-skeleton {
          height: 12px;
          margin-bottom: 14px;
          border-radius: 8px;
          background: linear-gradient(90deg, #F1F5F9, #E9D5FF, #F1F5F9);
          background-size: 200% 100%;
          animation: jobs-shimmer 1.4s infinite;
        }

        .jobs-skeleton-title {
          width: 65%;
          height: 18px;
        }

        .jobs-skeleton-short {
          width: 40%;
        }

        @keyframes jobs-shimmer {
          to { background-position: -200% 0; }
        }

        @media (max-width: 900px) {
          .jobs-filter-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .jobs-hero {
            padding: 60px 20px 70px;
          }

          .jobs-hero p {
            font-size: 14px;
          }

          .jobs-main {
            width: calc(100% - 28px);
          }

          .jobs-filter-panel {
            padding: 17px;
          }

          .jobs-filter-grid {
            grid-template-columns: 1fr;
          }

          .jobs-results-heading {
            align-items: flex-start;
          }

          .jobs-results-heading h2 {
            font-size: 20px;
          }

          .jobs-page .job-grid {
            grid-template-columns: 1fr;
          }

          .jobs-pagination {
            gap: 10px;
          }

          .jobs-pagination button {
            padding: 9px 11px;
          }
        }
      `}</style>

      <section className="jobs-hero">
        <div className="jobs-hero-content">
          <div className="jobs-eyebrow">
            <Sparkles size={15} />
            YOUR NEXT CAREER MOVE
          </div>

          <h1>
            Find Your Next <span>Opportunity</span>
          </h1>

          <p>
            Explore opportunities from our employer and recruitment partners.
            Discover your next role and take the next step in your IT career.
          </p>
        </div>
      </section>

      <main className="jobs-main">
        <section className="jobs-filter-panel">
          <div className="jobs-filter-heading">
            <Search size={19} />
            Find the right opportunity
          </div>

          <div className="jobs-filter-grid">
            <div className="jobs-input-wrap">
              <Search />
              <input
                type="text"
                placeholder="Search jobs..."
                value={filters.q}
                onChange={(e) => update('q', e.target.value)}
              />
            </div>

            <div className="jobs-input-wrap">
              <BriefcaseBusiness />
              <select
                value={filters.category_id}
                onChange={(e) => update('category_id', e.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="jobs-input-wrap">
              <Sparkles />
              <select
                value={filters.skill_id}
                onChange={(e) => update('skill_id', e.target.value)}
              >
                <option value="">Any skill</option>
                {skills.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="jobs-input-wrap">
              <MapPin />
              <input
                type="text"
                placeholder="Country (e.g. NP)"
                value={filters.country}
                onChange={(e) => update('country', e.target.value)}
              />
            </div>
          </div>
        </section>

        <div className="jobs-results-heading">
          <div>
            <h2>Explore Jobs</h2>
            <p>Find opportunities that match your skills and experience.</p>
          </div>

          <button className="jobs-clear-btn" onClick={clearFilters}>
            Clear filters
          </button>
        </div>

        {loading && (
          <div className="job-grid">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="jobs-skeleton-card">
                <div className="jobs-skeleton jobs-skeleton-title" />
                <div className="jobs-skeleton jobs-skeleton-short" />
                <div className="jobs-skeleton" />
                <div className="jobs-skeleton" />
              </div>
            ))}
          </div>
        )}

        {error && <p className="error">{error}</p>}

        {!loading && !error && jobs.length === 0 && (
          <div className="jobs-empty">
            <div className="jobs-empty-icon">
              <BriefcaseBusiness size={25} />
            </div>
            <h3>No jobs found</h3>
            <p>Try changing your search or clearing the filters.</p>
            <button className="jobs-clear-btn" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}

        {!loading && !error && jobs.length > 0 && (
          <div className="job-grid">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        {meta && meta.total_pages > 1 && (
          <div className="jobs-pagination">
            <button
              disabled={meta.page <= 1}
              onClick={() =>
                setFilters((f) => ({ ...f, page: f.page - 1 }))
              }
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <span>
              Page {meta.page} of {meta.total_pages}
            </span>

            <button
              disabled={meta.page >= meta.total_pages}
              onClick={() =>
                setFilters((f) => ({ ...f, page: f.page + 1 }))
              }
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
