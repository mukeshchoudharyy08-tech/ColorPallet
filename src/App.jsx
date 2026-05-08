import { useState, useCallback } from 'react'

/* ========== HELPER FUNCTIONS ========== */

function generateRandomHex() {
  const hex = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, '0')
  return `#${hex.toUpperCase()}`
}

/* ========== INLINE STYLES ========== */

const styles = {
  /* --- Keyframes injected via style tag --- */

  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    background: '#0a0a0f',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    color: '#f0f0f5',
  },

  orb1: {
    position: 'fixed',
    width: 500,
    height: 500,
    borderRadius: '50%',
    filter: 'blur(120px)',
    pointerEvents: 'none',
    zIndex: 0,
    opacity: 0.4,
    background: 'radial-gradient(circle, rgba(124,92,252,0.35), transparent 70%)',
    top: '-10%',
    left: '-10%',
  },

  orb2: {
    position: 'fixed',
    width: 400,
    height: 400,
    borderRadius: '50%',
    filter: 'blur(120px)',
    pointerEvents: 'none',
    zIndex: 0,
    opacity: 0.4,
    background: 'radial-gradient(circle, rgba(236,72,153,0.25), transparent 70%)',
    bottom: '-10%',
    right: '-10%',
  },

  orb3: {
    position: 'fixed',
    width: 300,
    height: 300,
    borderRadius: '50%',
    filter: 'blur(120px)',
    pointerEvents: 'none',
    zIndex: 0,
    opacity: 0.4,
    background: 'radial-gradient(circle, rgba(52,211,153,0.2), transparent 70%)',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  },

  header: {
    position: 'relative',
    zIndex: 1,
    textAlign: 'center',
    padding: '3rem 1.5rem 1rem',
  },

  headerIcon: {
    fontSize: '3rem',
    marginBottom: '0.75rem',
    display: 'inline-block',
  },

  headerTitle: {
    fontSize: 'clamp(2rem, 5vw, 3.2rem)',
    fontWeight: 900,
    letterSpacing: '-0.03em',
    background: 'linear-gradient(135deg, #f0f0f5 0%, #7c5cfc 50%, #ec4899 100%)',
    backgroundSize: '200% 200%',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    lineHeight: 1.1,
    animation: 'gradientShift 4s ease-in-out infinite',
  },

  headerSubtitle: {
    fontSize: '1rem',
    color: '#8888aa',
    marginTop: '0.75rem',
    fontWeight: 400,
  },

  headerSubtitleSpan: {
    color: '#9f85ff',
    fontWeight: 600,
  },

  generateBtn: {
    position: 'relative',
    zIndex: 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.6rem',
    padding: '1rem 2.2rem',
    margin: '1.5rem 0 2.5rem',
    fontFamily: "'Inter', sans-serif",
    fontSize: '1.05rem',
    fontWeight: 700,
    color: '#fff',
    background: 'linear-gradient(135deg, #7c5cfc, #9f85ff, #c084fc)',
    backgroundSize: '200% 200%',
    border: 'none',
    borderRadius: 28,
    cursor: 'pointer',
    boxShadow: '0 4px 30px rgba(124,92,252,0.3)',
    transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  generateBtnIcon: {
    fontSize: '1.3rem',
    transition: 'transform 300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  colorCount: {
    position: 'relative',
    zIndex: 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    fontSize: '0.85rem',
    color: '#555570',
    fontWeight: 500,
    marginBottom: '1.25rem',
    padding: '0.4rem 1rem',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 28,
  },

  colorCountNumber: {
    color: '#9f85ff',
    fontWeight: 700,
    fontFamily: "'JetBrains Mono', monospace",
  },

  clearBtn: {
    position: 'relative',
    zIndex: 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.5rem 1.2rem',
    marginBottom: '1.5rem',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#555570',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 28,
    cursor: 'pointer',
    transition: 'all 150ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  paletteGrid: {
    position: 'relative',
    zIndex: 1,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '1.25rem',
    width: '100%',
    maxWidth: 1100,
    padding: '0 1.5rem 3rem',
  },

  colorCard: {
    position: 'relative',
    borderRadius: 20,
    overflow: 'hidden',
    cursor: 'pointer',
    background: '#1a1a2e',
    border: '1px solid rgba(255,255,255,0.08)',
    transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
    animation: 'scaleIn 0.4s ease-out both',
  },

  colorCardHover: {
    transform: 'translateY(-6px) scale(1.02)',
    borderColor: 'rgba(255,255,255,0.15)',
    boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
  },

  swatch: {
    height: 180,
    width: '100%',
    transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  cardInfo: {
    padding: '1rem 1.2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: '#1a1a2e',
    borderTop: '1px solid rgba(255,255,255,0.08)',
  },

  cardHex: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '1.1rem',
    fontWeight: 700,
    color: '#f0f0f5',
    letterSpacing: '0.02em',
    textTransform: 'uppercase',
  },

  copyHint: {
    fontSize: '0.75rem',
    color: '#555570',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
    transition: 'color 150ms',
  },

  copiedOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: 'rgba(0,0,0,0.75)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    color: '#34d399',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.95rem',
    fontWeight: 700,
    padding: '0.75rem 1.5rem',
    borderRadius: 14,
    border: '1px solid #34d399',
    boxShadow: '0 0 30px rgba(52,211,153,0.3)',
    animation: 'copyFlash 0.4s ease-out',
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    pointerEvents: 'none',
  },

  emptyState: {
    position: 'relative',
    zIndex: 1,
    textAlign: 'center',
    padding: '4rem 2rem',
  },

  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem',
    display: 'block',
  },

  emptyText: {
    fontSize: '1.15rem',
    color: '#8888aa',
    fontWeight: 500,
  },

  emptyTextSpan: {
    color: '#9f85ff',
    fontWeight: 700,
  },

  footer: {
    position: 'relative',
    zIndex: 1,
    textAlign: 'center',
    padding: '2rem 1rem',
    marginTop: 'auto',
    color: '#555570',
    fontSize: '0.8rem',
  },

  footerSpan: {
    color: '#9f85ff',
    fontWeight: 600,
  },
}

/* ========== GLOBAL KEYFRAMES (injected once) ========== */

const keyframesCSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');

*, *::before, *::after {
  margin: 0; padding: 0; box-sizing: border-box;
}

body {
  background: #0a0a0f;
  -webkit-font-smoothing: antialiased;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes copyFlash {
  0% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.08); }
  100% { transform: translate(-50%, -50%) scale(1); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
`

/* ========== COLOR CARD COMPONENT ========== */

function ColorCard({ color, index }) {
  const [copied, setCopied] = useState(false)
  const [hovered, setHovered] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(color)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = color
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }, [color])

  const cardStyle = {
    ...styles.colorCard,
    animationDelay: `${index * 0.06}s`,
    ...(hovered ? styles.colorCardHover : {}),
  }

  const swatchStyle = {
    ...styles.swatch,
    backgroundColor: color,
    height: hovered ? 190 : 180,
  }

  return (
    <div
      style={cardStyle}
      onClick={handleCopy}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={`Click to copy ${color}`}
      id={`color-card-${index}`}
    >
      <div style={swatchStyle} />
      <div style={styles.cardInfo}>
        <span style={styles.cardHex}>{color}</span>
        <span style={{ ...styles.copyHint, color: hovered ? '#8888aa' : '#555570' }}>
          {copied ? '✓ Copied' : '📋 Click to copy'}
        </span>
      </div>

      {copied && (
        <div style={styles.copiedOverlay}>
          <span>✓</span> Copied!
        </div>
      )}
    </div>
  )
}

/* ========== MAIN APP COMPONENT ========== */

function App() {
  const [colors, setColors] = useState([])
  const [btnHovered, setBtnHovered] = useState(false)
  const [clearHovered, setClearHovered] = useState(false)

  const handleGenerate = useCallback(() => {
    const newColors = Array.from({ length: 5 }, () => generateRandomHex())
    setColors((prev) => [...newColors, ...prev])
  }, [])

  const handleClear = useCallback(() => {
    setColors([])
  }, [])

  const btnStyle = {
    ...styles.generateBtn,
    ...(btnHovered
      ? {
          transform: 'translateY(-3px) scale(1.03)',
          boxShadow: '0 8px 40px rgba(124,92,252,0.3), 0 0 60px rgba(124,92,252,0.3)',
          backgroundPosition: '100% 50%',
        }
      : {}),
  }

  const clearStyle = {
    ...styles.clearBtn,
    ...(clearHovered
      ? {
          color: '#f87171',
          borderColor: 'rgba(248,113,113,0.3)',
          background: 'rgba(248,113,113,0.08)',
        }
      : {}),
  }

  return (
    <div style={styles.app}>
      {/* Inject keyframe animations */}
      <style>{keyframesCSS}</style>

      {/* Background orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />
      <div style={styles.orb3} />

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerIcon}>🎨</div>
        <h1 style={styles.headerTitle}>Color Palette Generator</h1>
        <p style={styles.headerSubtitle}>
          Generate random hex codes · <span style={styles.headerSubtitleSpan}>Click to copy</span>
        </p>
      </header>

      {/* Generate Button */}
      <button
        style={btnStyle}
        onClick={handleGenerate}
        onMouseEnter={() => setBtnHovered(true)}
        onMouseLeave={() => setBtnHovered(false)}
        id="generate-btn"
      >
        <span
          style={{
            ...styles.generateBtnIcon,
            transform: btnHovered ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          ✦
        </span>
        Generate Colors
      </button>

      {/* Color count & clear */}
      {colors.length > 0 && (
        <>
          <div style={styles.colorCount}>
            🎯 <span style={styles.colorCountNumber}>{colors.length}</span> colors generated
          </div>
          <button
            style={clearStyle}
            onClick={handleClear}
            onMouseEnter={() => setClearHovered(true)}
            onMouseLeave={() => setClearHovered(false)}
            id="clear-btn"
          >
            ✕ Clear All
          </button>
        </>
      )}

      {/* Palette grid */}
      {colors.length > 0 ? (
        <div style={styles.paletteGrid}>
          {colors.map((color, index) => (
            <ColorCard key={`${color}-${index}`} color={color} index={index} />
          ))}
        </div>
      ) : (
        <div style={styles.emptyState}>
          <span style={styles.emptyIcon}>🌈</span>
          <p style={styles.emptyText}>
            Click <span style={styles.emptyTextSpan}>Generate Colors</span> to get started
          </p>
        </div>
      )}

      {/* Footer */}
      <footer style={styles.footer}>
        Built by <span style={styles.footerSpan}>Mukesh choudhary</span>
      </footer>
    </div>
  )
}

export default App
