import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CONTACT_INFO } from '../data/portfolioData'
import ahsanAbout from '../assets/ahsan-about.jpeg'
import './HireMe.css'

const DELIVERABLES = [
  {
    id: 'brand-identity',
    num: '01',
    icon: '◈',
    title: 'Brand identity & visual guidelines',
    desc: 'Logos, typography systems, color palettes, and clear usage rules built to stay cohesive across press and digital.',
    tags: ['Logos', 'Typography', 'Guidelines'],
  },
  {
    id: 'packaging',
    num: '02',
    icon: '⬡',
    title: 'Packaging, labels, sleeves & CMYK press-ready files',
    desc: 'Dieline-accurate boxes, sleeves, product labels, and verified pre-press artwork engineered straight for production.',
    tags: ['Dielines', 'Sleeves', 'CMYK Pre-Press'],
  },
  {
    id: 'layouts',
    num: '03',
    icon: '▤',
    title: 'Menus, editorial & static campaign layouts',
    desc: 'Print-ready restaurant menus, editorial pieces, and structured static campaign assets tailored to your brand voice.',
    tags: ['Menus', 'Editorial', 'Campaigns'],
  },
  {
    id: 'ai-concepts',
    num: '04',
    icon: '✦',
    title: 'AI-assisted visual concepts & mockup compositions',
    desc: 'Rapid creative exploration, photorealistic mockup scenes, and elevated concept compositions for faster sign-off.',
    tags: ['AI Concepts', 'Mockups', 'Art Direction'],
  },
]

const ENGAGEMENT_MODELS = [
  {
    id: 'Freelance Project',
    badge: 'One-Time Scope',
    title: 'Freelance Project',
    tagline: 'Ideal for a focused launch — logo, menu, packaging sleeve, or campaign set.',
    points: [
      'Defined deliverables & timeline',
      'Direct designer communication',
      'Print-ready CMYK & digital exports',
    ],
    cta: 'Start a Project',
  },
  {
    id: 'Monthly Retainer',
    badge: 'Most Popular',
    featured: true,
    title: 'Monthly Retainer',
    tagline: 'Ongoing creative support for brands needing steady campaigns, menus & packaging.',
    points: [
      'Priority turnaround each week',
      'Consistent brand system control',
      'Flexible monthly deliverable mix',
    ],
    cta: 'Book Retainer',
  },
  {
    id: 'Remote Collaboration',
    badge: 'Teams & Agencies',
    title: 'Remote Collaboration',
    tagline: 'Plug-and-play graphic & pre-press support for studios, agencies & global teams.',
    points: [
      'Seamless async workflow',
      'Timezone-friendly handoffs',
      'Production-ready source files',
    ],
    cta: 'Collaborate Remotely',
  },
]

const TIMELINES = [
  'Urgent (1 week)',
  'Standard (2–4 weeks)',
  'Ongoing / Monthly',
  'Flexible',
]

const PROCESS_STEPS = [
  { step: '01', title: 'Quick Brief', desc: 'Share your goal, deliverables & deadline in under a minute.' },
  { step: '02', title: 'Direction', desc: 'Align on visual mood, references & clear scope.' },
  { step: '03', title: 'Craft & Pre-Press', desc: 'Design, refine, and prep dielines or CMYK files.' },
  { step: '04', title: 'Final Handoff', desc: 'Receive press-ready & digital assets ready to launch.' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function HireMe() {
  const briefRef = useRef(null)
  const [engagement, setEngagement] = useState('Monthly Retainer')
  const [selectedDeliverables, setSelectedDeliverables] = useState([
    'Brand identity & visual guidelines',
  ])
  const [timeline, setTimeline] = useState('Standard (2–4 weeks)')
  const [form, setForm] = useState({ name: '', email: '', details: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const toggleDeliverable = (title) => {
    setSelectedDeliverables((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title],
    )
  }

  const pickPlan = (planId) => {
    setEngagement(planId)
    setIsSubmitted(false)
    briefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const buildWhatsAppLink = () => {
    const base = CONTACT_INFO.whatsappUrl || 'https://wa.me/923084583430'
    const deliverablesText =
      selectedDeliverables.length > 0 ? selectedDeliverables.join(', ') : 'Not selected yet'
    const msg = [
      `Hi Muhammad Ahsan, I'd like to hire you!`,
      `• Engagement: ${engagement}`,
      `• Deliverables: ${deliverablesText}`,
      `• Timeline: ${timeline}`,
      form.name ? `• Name: ${form.name}` : null,
      form.details ? `• Brief: ${form.details}` : null,
    ]
      .filter(Boolean)
      .join('\n')
    return `${base}?text=${encodeURIComponent(msg)}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')
    const recipient = CONTACT_INFO.email || 'm.ahsanmahmood126@gmail.com'
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 8000)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `🚀 New Hire Inquiry: ${form.name || 'Client'} — ${engagement}`,
          _template: 'table',
          _captcha: 'false',
          ...(form.email ? { _replyto: form.email } : {}),
          Engagement: engagement,
          Deliverables: selectedDeliverables.join(', ') || 'Not specified',
          Timeline: timeline,
          Name: form.name || 'Not specified',
          Email: form.email || 'Not specified',
          Brief: form.details,
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (response.ok && data.success !== 'false' && data.success !== false) {
        setIsSubmitted(true)
      } else {
        setErrorMessage(
          data.message || 'Email service needs activation or took too long. Please use WhatsApp for instant reply.',
        )
      }
    } catch (err) {
      setErrorMessage(
        err.name === 'AbortError'
          ? 'Email server is responding slowly. Please try again or send directly on WhatsApp.'
          : 'Could not reach email service right now. Please send directly on WhatsApp.',
      )
    } finally {
      clearTimeout(timeoutId)
      setIsSubmitting(false)
    }
  }

  return (
    <motion.main
      className="page hire-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
    >
      <Link to="/" className="back-home" id="back-home">
        ← Home
      </Link>

      {/* ============ 1. Hero Bento ============ */}
      <section className="hire-hero">
        <div className="hire-hero-copy">
          <div className="hire-availability">
            <span className="hire-dot" aria-hidden="true" />
            <span>Available for Freelance, Retainers &amp; Remote Collabs</span>
          </div>

          <h1 className="hire-title">
            Let’s build your next <span>standout brand.</span>
          </h1>

          <p className="hire-bio">
            I’m Muhammad Ahsan, a graphic designer based in Lahore specializing in brand systems,
            packaging design, static layouts, and pre-press print production. I help businesses turn
            ideas into cohesive visual identities—from menus, sleeves, and dieline-ready packaging
            to structured campaign assets built for both press and digital. Available for freelance
            projects, retainers, and remote collaborations.
          </p>

          <div className="hire-hero-actions">
            <button
              type="button"
              className="hire-btn-primary"
              id="hire-scroll-brief"
              onClick={() => briefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              Start a Quick Brief ↓
            </button>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hire-btn-secondary"
              id="hire-whatsapp-top"
            >
              WhatsApp Chat →
            </a>
            <a
              href={CONTACT_INFO.cvFile || '/Ahsan-Mahmood-CV.pdf'}
              download="Ahsan-Mahmood-Creative-Designer-CV.pdf"
              className="hire-btn-ghost"
            >
              Download CV
            </a>
          </div>

          <div className="hire-quick-meta">
            <div>
              <strong>Lahore, PK</strong>
              <span>Global Remote</span>
            </div>
            <div>
              <strong>3+ Years</strong>
              <span>5 Companies</span>
            </div>
            <div>
              <strong>Press + Digital</strong>
              <span>CMYK Dieline Ready</span>
            </div>
          </div>
        </div>

        <motion.div
          className="hire-portrait-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="hire-portrait-frame">
            <img src={ahsanAbout} alt="Muhammad Ahsan — Graphic Designer in Lahore" />
            <div className="hire-portrait-overlay">
              <span className="hire-role-pill">Brand · Packaging · Pre-Press</span>
              <strong>Muhammad Ahsan</strong>
              <small>Graphic Designer · Lahore</small>
            </div>
          </div>
          <button
            type="button"
            className="hire-email-copy"
            onClick={copyEmail}
            title="Copy email address"
          >
            <span>{CONTACT_INFO.email}</span>
            <b>{copied ? 'Copied ✓' : 'Copy'}</b>
          </button>
        </motion.div>
      </section>

      {/* ============ 2. Core Deliverables Bento ============ */}
      <section className="hire-section">
        <div className="hire-section-head">
          <span className="eyebrow">What I Deliver</span>
          <h2>Core deliverables.</h2>
        </div>

        <div className="hire-deliverables-grid">
          {DELIVERABLES.map((item, i) => (
            <motion.article key={item.id} className="deliverable-card" {...fadeUp(i * 0.06)}>
              <div className="deliverable-top">
                <span className="deliverable-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="deliverable-num">{item.num}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div className="deliverable-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ============ 3. Ways to Hire ============ */}
      <section className="hire-section">
        <div className="hire-section-head">
          <span className="eyebrow">Simple Collaboration</span>
          <h2>Pick how you want to hire.</h2>
        </div>

        <div className="hire-models-grid">
          {ENGAGEMENT_MODELS.map((model, i) => (
            <motion.div
              key={model.id}
              className={`hire-model-card ${model.featured ? 'featured' : ''}`}
              {...fadeUp(i * 0.07)}
            >
              <div className="model-badge">{model.badge}</div>
              <h3>{model.title}</h3>
              <p>{model.tagline}</p>
              <ul>
                {model.points.map((pt) => (
                  <li key={pt}>
                    <span aria-hidden="true">✦</span>
                    {pt}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="model-cta"
                onClick={() => pickPlan(model.id)}
              >
                {model.cta} →
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ 4. Smooth 4-Step Process ============ */}
      <section className="hire-section hire-process-wrap">
        <div className="hire-section-head">
          <span className="eyebrow">How It Works</span>
          <h2>From idea to press-ready.</h2>
        </div>

        <div className="hire-process-grid">
          {PROCESS_STEPS.map((s, i) => (
            <motion.div key={s.step} className="process-step" {...fadeUp(i * 0.05)}>
              <span className="process-num">{s.step}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ 5. Interactive Quick Hire Brief ============ */}
      <section className="hire-section hire-brief-section" id="hire-brief" ref={briefRef}>
        <div className="hire-section-head">
          <span className="eyebrow">Instant Booking</span>
          <h2>Hire me in 60 seconds.</h2>
          <p className="hire-section-sub">
            Select what you need and send directly via email or WhatsApp — no back-and-forth delays.
          </p>
        </div>

        <div className="hire-brief-card">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="done"
                className="hire-success"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
              >
                <div className="hire-success-icon" aria-hidden="true">
                  ✓
                </div>
                <h3>Brief sent to Muhammad Ahsan!</h3>
                <p>
                  Shukriya {form.name || ''}! Your <b>{engagement}</b> brief has been dispatched.
                  For an even faster reply, you can also open it directly on WhatsApp.
                </p>
                <div className="hire-success-actions">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hire-btn-primary"
                  >
                    Also Send on WhatsApp →
                  </a>
                  <button
                    type="button"
                    className="hire-btn-secondary"
                    onClick={() => {
                      setIsSubmitted(false)
                      setForm({ name: '', email: '', details: '' })
                    }}
                  >
                    Send Another Brief
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="hire-brief-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="brief-group">
                  <label>1. Engagement Type</label>
                  <div className="brief-chips">
                    {ENGAGEMENT_MODELS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`brief-chip ${engagement === m.id ? 'active' : ''}`}
                        onClick={() => setEngagement(m.id)}
                      >
                        {m.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="brief-group">
                  <label>
                    2. Core Deliverables Needed <span>(select one or more)</span>
                  </label>
                  <div className="brief-chips">
                    {DELIVERABLES.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={`brief-chip ${selectedDeliverables.includes(d.title) ? 'active' : ''}`}
                        onClick={() => toggleDeliverable(d.title)}
                      >
                        {d.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="brief-group">
                  <label>3. Ideal Timeline</label>
                  <div className="brief-chips">
                    {TIMELINES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`brief-chip ${timeline === t ? 'active' : ''}`}
                        onClick={() => setTimeline(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="brief-split">
                  <div className="brief-field">
                    <label htmlFor="hire-name">Your Name</label>
                    <input
                      id="hire-name"
                      type="text"
                      required
                      placeholder="e.g. Sarah Ahmed"
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div className="brief-field">
                    <label htmlFor="hire-email">Email Address</label>
                    <input
                      id="hire-email"
                      type="email"
                      required
                      placeholder="e.g. sarah@brand.com"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="brief-field">
                  <label htmlFor="hire-details">Short Project Brief</label>
                  <textarea
                    id="hire-details"
                    required
                    rows={4}
                    placeholder="Share a quick overview of your brand, packaging specs, quantity of layouts, or goals..."
                    value={form.details}
                    onChange={(e) => setForm((p) => ({ ...p, details: e.target.value }))}
                  />
                </div>

                {errorMessage && (
                  <p role="alert" style={{ color: 'var(--highlight)', fontSize: '0.9rem', fontWeight: 700, margin: 0 }}>
                    {errorMessage}
                  </p>
                )}

                <div className="brief-submit-row">
                  <button
                    type="submit"
                    className="hire-btn-primary"
                    id="hire-submit-email"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending Brief...' : 'Send Brief via Email →'}
                  </button>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hire-btn-secondary"
                    id="hire-submit-whatsapp"
                  >
                    Send This Brief on WhatsApp ↗
                  </a>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </motion.main>
  )
}
