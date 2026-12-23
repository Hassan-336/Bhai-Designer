import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LOGOS, PAGE_IMAGES } from '../data/portfolioData'
import MarqueeSlider from '../components/MarqueeSlider/MarqueeSlider'
import Lightbox from '../components/Lightbox/Lightbox'
import './Logofolio.css'

const FEATURED_INDICES = new Set([1, 7, 13]) // Big 2x2 showcase tiles in bento mode

function formatIndex(i) {
  return String(i + 1).padStart(2, '0')
}

export default function Logofolio() {
  const [viewMode, setViewMode] = useState('bento') // 'bento' | 'grid'
  const [colorMode, setColorMode] = useState('hover') // 'hover' | 'color' | 'mono'
  const [selectedLogoIdx, setSelectedLogoIdx] = useState(null)
  const [modalBg, setModalBg] = useState('light') // 'light' | 'dark' | 'blue'
  const [modalVariant, setModalVariant] = useState('color') // 'color' | 'bw'
  const [activeMockup, setActiveMockup] = useState(null)

  const logos = LOGOS || []
  const mockupImages = PAGE_IMAGES.logofolio || []
  const selectedLogo = selectedLogoIdx !== null ? logos[selectedLogoIdx] : null

  // Keyboard navigation for logo inspector modal
  useEffect(() => {
    if (selectedLogoIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedLogoIdx(null)
      if (e.key === 'ArrowRight') setSelectedLogoIdx((i) => (i + 1) % logos.length)
      if (e.key === 'ArrowLeft') setSelectedLogoIdx((i) => (i - 1 + logos.length) % logos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedLogoIdx, logos.length])

  const openInspector = (idx) => {
    setSelectedLogoIdx(idx)
    setModalVariant(colorMode === 'mono' ? 'bw' : 'color')
    setModalBg('light')
  }

  return (
    <motion.main
      className="page logofolio-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
    >
      <Link to="/" className="back-home" id="back-home">
        ← Home
      </Link>

      {/* ============ Editorial Header ============ */}
      <header className="lf-header">
        <div className="lf-header-copy">
          <span className="eyebrow">Selected Brand Marks · 2021–2026</span>
          <h1 className="lf-title">
            Logofolio<span>.</span>
          </h1>
          <p className="lf-subtitle">
            Bold wordmarks, emblems, and identities built to stay unmistakable across print,
            packaging, and screens. Click any mark to inspect it up close.
          </p>
        </div>

        <div className="lf-controls">
          <div className="lf-count-pill">
            <strong>{logos.length}</strong>
            <span>Marks</span>
          </div>

          <div className="lf-toggle-group" role="group" aria-label="Color display mode">
            {[
              { id: 'hover', label: 'Reveal' },
              { id: 'color', label: 'Color' },
              { id: 'mono', label: 'Mono' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                className={colorMode === m.id ? 'active' : ''}
                onClick={() => setColorMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="lf-toggle-group" role="group" aria-label="Layout view">
            <button
              type="button"
              className={viewMode === 'bento' ? 'active' : ''}
              onClick={() => setViewMode('bento')}
            >
              Bento
            </button>
            <button
              type="button"
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => setViewMode('grid')}
            >
              Big Grid
            </button>
          </div>
        </div>
      </header>

      {/* ============ Optional Mockup Marquee if user adds files to assets/logofolio ============ */}
      {mockupImages.length > 0 && (
        <MarqueeSlider
          images={mockupImages}
          title="Logofolio"
          onImageClick={(src) => setActiveMockup(src)}
          speed={95}
        />
      )}

      {/* ============ Kinetic Logo Ticker Ribbon (Seamless Infinite Loop) ============ */}
      {logos.length > 0 && (
        <section className="lf-ticker" aria-label="Logo ticker preview">
          <div className="lf-ticker-viewport">
            <div className="lf-ticker-track">
              {logos.map((logo, idx) => (
                <button
                  key={`a-${logo.name}-${idx}`}
                  type="button"
                  className="lf-ticker-item"
                  onClick={() => openInspector(idx)}
                  title="Inspect logo"
                >
                  <img src={logo.color} alt={logo.name} loading="eager" decoding="async" />
                </button>
              ))}
            </div>
            <div className="lf-ticker-track" aria-hidden="true">
              {logos.map((logo, idx) => (
                <button
                  key={`b-${logo.name}-${idx}`}
                  type="button"
                  className="lf-ticker-item"
                  onClick={() => openInspector(idx)}
                  tabIndex={-1}
                  title="Inspect logo"
                >
                  <img src={logo.color} alt="" loading="eager" decoding="async" />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ Main Bento / Big Grid Gallery ============ */}
      {logos.length > 0 ? (
        <section
          className={`lf-gallery ${viewMode === 'bento' ? 'mode-bento' : 'mode-grid'} color-${colorMode}`}
          aria-label="Logo gallery"
        >
          {logos.map((logo, i) => {
            const isHero = viewMode === 'bento' && FEATURED_INDICES.has(i)
            return (
              <motion.button
                key={logo.name}
                type="button"
                className={`lf-tile ${isHero ? 'tile-hero' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: Math.min(i % 6, 5) * 0.04 }}
                onClick={() => openInspector(i)}
                aria-label={`Inspect logo ${formatIndex(i)}`}
              >
                <span className="lf-tile-index">{formatIndex(i)}</span>
                <span className="lf-tile-action">Inspect ↗</span>

                <div className="lf-logo-stage">
                  {logo.bw && (
                    <img
                      className="lf-img lf-img-bw"
                      src={logo.bw}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <img
                    className={`lf-img lf-img-color ${!logo.bw ? 'no-bw-pair' : ''}`}
                    src={logo.color}
                    alt={`Logo mark ${formatIndex(i)}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </motion.button>
            )
          })}
        </section>
      ) : (
        <p className="empty">
          Logo section: logos <code>src/assets/logos/</code> mein daalo.
        </p>
      )}

      {/* ============ Bottom CTA Strip ============ */}
      <section className="lf-cta-strip">
        <div>
          <span className="eyebrow">Have a brand in mind?</span>
          <h2>Need a logo that actually stands out?</h2>
        </div>
        <Link to="/hire" className="lf-cta-btn">
          Hire Me for Branding →
        </Link>
      </section>

      {/* ============ Fullscreen Brand Mark Inspector Modal ============ */}
      <AnimatePresence>
        {selectedLogo && (
          <motion.div
            className="lf-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLogoIdx(null)}
          >
            <motion.div
              className="lf-modal"
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lf-modal-top">
                <div className="lf-modal-meta">
                  <span className="lf-modal-num">
                    {formatIndex(selectedLogoIdx)} / {String(logos.length).padStart(2, '0')}
                  </span>
                  <strong>Brand Mark Preview</strong>
                </div>
                <button
                  type="button"
                  className="lf-modal-close"
                  onClick={() => setSelectedLogoIdx(null)}
                  aria-label="Close preview"
                >
                  ✕
                </button>
              </div>

              <div className={`lf-modal-stage bg-${modalBg}`}>
                <img
                  src={modalVariant === 'bw' && selectedLogo.bw ? selectedLogo.bw : selectedLogo.color}
                  alt={`Logo ${formatIndex(selectedLogoIdx)}`}
                  className={modalVariant === 'bw' && !selectedLogo.bw ? 'force-mono' : ''}
                />
              </div>

              <div className="lf-modal-bar">
                <div className="lf-modal-switches">
                  <div className="lf-mini-switch">
                    <button
                      type="button"
                      className={modalVariant === 'color' ? 'active' : ''}
                      onClick={() => setModalVariant('color')}
                    >
                      Color
                    </button>
                    <button
                      type="button"
                      className={modalVariant === 'bw' ? 'active' : ''}
                      onClick={() => setModalVariant('bw')}
                    >
                      B&amp;W
                    </button>
                  </div>

                  <div className="lf-bg-dots" aria-label="Preview background color">
                    {[
                      { id: 'light', label: 'Light background', color: '#faf8f3' },
                      { id: 'dark', label: 'Dark background', color: '#11131a' },
                      { id: 'blue', label: 'Brand blue background', color: '#1e2fff' },
                    ].map((bg) => (
                      <button
                        key={bg.id}
                        type="button"
                        className={`lf-bg-dot ${modalBg === bg.id ? 'active' : ''}`}
                        style={{ background: bg.color }}
                        onClick={() => setModalBg(bg.id)}
                        aria-label={bg.label}
                        title={bg.label}
                      />
                    ))}
                  </div>
                </div>

                <div className="lf-modal-nav">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedLogoIdx((i) => (i - 1 + logos.length) % logos.length)
                    }
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLogoIdx((i) => (i + 1) % logos.length)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mockup Lightbox if any */}
      <AnimatePresence>
        {activeMockup && (
          <Lightbox
            src={activeMockup}
            alt="Logofolio showcase"
            onClose={() => setActiveMockup(null)}
          />
        )}
      </AnimatePresence>
    </motion.main>
  )
}
