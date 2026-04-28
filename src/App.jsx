import './App.css'

const NAV_LINKS = ['About', 'Attractions', 'Sacred Sites', 'Getting There']

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">🛕 Nakhon Pathom</div>
      <ul className="navbar-links">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase().replace(' ', '-')}`}>{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-badge">Heart of Central Thailand</span>
        <h1 className="hero-title">Discover Nakhon Pathom</h1>
        <p className="hero-subtitle">
          Home to the world's tallest Buddhist stupa, ancient royal palaces,
          and the warmth of central Thai culture — just an hour from Bangkok.
        </p>
        <div className="hero-actions">
          <a href="#attractions" className="btn btn-primary">Explore Attractions</a>
          <a href="#getting-there" className="btn btn-outline">Plan Your Trip</a>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll to explore</span>
        <div className="scroll-arrow">↓</div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">The Province</span>
          <h2>About Nakhon Pathom</h2>
          <p className="section-subtitle">
            One of Thailand's oldest cities and a living testament to Buddhist heritage
          </p>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Nakhon Pathom — believed to be among the oldest settlements in Thailand — takes its
              name from the Pali words meaning <em>"First City"</em>. Located just 56 km west of
              Bangkok, it sits at the crossroads of ancient trade routes in the fertile central plains.
            </p>
            <p>
              The province is dominated by the magnificent Phra Pathom Chedi, soaring 127 metres —
              the tallest Buddhist stupa in the world. Beyond this iconic landmark, Nakhon Pathom
              offers royal palaces, lush gardens, and the authentic flavours of central Thai cuisine.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">127 m</span>
                <span className="stat-label">Tallest Stupa</span>
              </div>
              <div className="stat">
                <span className="stat-number">2,168 km²</span>
                <span className="stat-label">Province Area</span>
              </div>
              <div className="stat">
                <span className="stat-number">56 km</span>
                <span className="stat-label">From Bangkok</span>
              </div>
              <div className="stat">
                <span className="stat-number">2,500+</span>
                <span className="stat-label">Years of History</span>
              </div>
            </div>
          </div>
          <div className="about-image-wrap">
            <div className="about-image">
              <div className="image-placeholder">
                <span>🛕</span>
                <p>Phra Pathom Chedi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const ATTRACTIONS = [
  {
    icon: '🛕',
    title: 'Phra Pathom Chedi',
    desc: "The world's tallest Buddhist stupa at 127 m, enshrining a sacred relic of the Lord Buddha. A breathtaking monument visible from kilometres away.",
    tag: 'Must-See',
  },
  {
    icon: '🏛️',
    title: 'Sanam Chandra Palace',
    desc: 'A royal palace complex built by King Rama VI blending Thai, European, and Khmer styles, set in expansive manicured gardens.',
    tag: 'Royal Heritage',
  },
  {
    icon: '🍋',
    title: 'Pomelo Orchards',
    desc: "Nakhon Pathom is Thailand's pomelo capital. Visit lush orchards during harvest season (Aug–Oct) for fresh fruit sampling straight from the tree.",
    tag: 'Agritourism',
  },
  {
    icon: '🎭',
    title: 'Ancient Fairs & Festivals',
    desc: 'The annual Phra Pathom Chedi Fair (Nov) fills the temple grounds with traditional performances, street food, and vibrant cultural displays.',
    tag: 'Culture',
  },
  {
    icon: '🍢',
    title: 'Local Street Food',
    desc: 'Try Khao Lam (grilled sticky rice in bamboo), Pad Thai Mueang Nakhon, and fresh coconut desserts from the bustling market stalls.',
    tag: 'Food',
  },
  {
    icon: '🌿',
    title: 'Rose Garden & Wildlife',
    desc: 'The Sampran Riverside (Rose Garden) hosts Thai cultural shows, elephant experiences, and beautiful floral gardens along the Tha Chin River.',
    tag: 'Nature & Culture',
  },
]

function Attractions() {
  return (
    <section className="section activities" id="attractions">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Things To Do</span>
          <h2>Attractions</h2>
          <p className="section-subtitle">
            From sacred monuments to royal gardens, Nakhon Pathom delights at every turn
          </p>
        </div>
        <div className="activities-grid">
          {ATTRACTIONS.map((a) => (
            <div className="activity-card" key={a.title}>
              <div className="activity-icon">{a.icon}</div>
              <span className="activity-tag">{a.tag}</span>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const SACRED_SITES = [
  {
    name: 'Phra Pathom Chedi',
    desc: 'The centrepiece of the province — a towering orange-tiled chedi that houses a sacred Buddha relic and draws pilgrims from across Thailand.',
    emoji: '🛕',
    vibe: 'Iconic',
  },
  {
    name: 'Wat Phra Pathom Chedi',
    desc: 'The temple complex surrounding the great stupa, with ornate pavilions, beautiful murals, and resident monks conducting daily rituals.',
    emoji: '🪷',
    vibe: 'Spiritual',
  },
  {
    name: 'Sanam Chandra Palace Temple',
    desc: 'A serene royal chapel within the Sanam Chandra Palace grounds — a quiet retreat blending Khmer architectural influences with Thai craftsmanship.',
    emoji: '🏛️',
    vibe: 'Royal',
  },
  {
    name: 'Don Wai Floating Market',
    desc: 'A riverside market steeped in decades of tradition, offering fresh local produce, antiques, and authentic central Thai snacks along the Tha Chin River.',
    emoji: '🛶',
    vibe: 'Traditional',
  },
]

function SacredSites() {
  return (
    <section className="section beaches" id="sacred-sites">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Heritage</span>
          <h2>Sacred Sites</h2>
          <p className="section-subtitle">
            Each site carries centuries of devotion — come with an open heart
          </p>
        </div>
        <div className="beaches-grid">
          {SACRED_SITES.map((site) => (
            <div className="beach-card" key={site.name}>
              <div className="beach-emoji">{site.emoji}</div>
              <div className="beach-info">
                <div className="beach-vibe">{site.vibe}</div>
                <h3>{site.name}</h3>
                <p>{site.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const TRANSPORT_OPTIONS = [
  {
    icon: '🚆',
    from: 'By Train',
    detail:
      'Regular trains depart from Bangkok Hua Lamphong and Bang Sue stations. The journey takes about 1 hour — scenic and affordable, dropping you right at the city centre.',
  },
  {
    icon: '🚌',
    from: 'By Bus',
    detail:
      "Air-conditioned buses depart from Bangkok's Southern Bus Terminal (Sai Tai Mai) every 20–30 minutes. Travel time is 1–1.5 hours depending on traffic.",
  },
  {
    icon: '🚗',
    from: 'By Car',
    detail:
      'Take Highway 4 (Phetkasem Road) west from Bangkok. The 56 km drive takes about 1 hour outside rush hour — a comfortable day trip or weekend getaway.',
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const PEAK_MONTHS = ['Nov', 'Dec', 'Jan', 'Feb']
const OK_MONTHS = ['Mar', 'Apr', 'Oct']

function GettingThere() {
  return (
    <section className="section getting-there" id="getting-there">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Travel</span>
          <h2>Getting There</h2>
          <p className="section-subtitle">Nakhon Pathom is one of Thailand's easiest day trips from the capital</p>
        </div>
        <div className="transport-grid">
          {TRANSPORT_OPTIONS.map((t) => (
            <div className="transport-card" key={t.from}>
              <div className="transport-icon">{t.icon}</div>
              <h3>{t.from}</h3>
              <p>{t.detail}</p>
            </div>
          ))}
        </div>
        <div className="best-time">
          <h3>🗓️ Best Time to Visit</h3>
          <div className="months-grid">
            {MONTHS.map((m) => {
              const cls = PEAK_MONTHS.includes(m) ? 'peak' : OK_MONTHS.includes(m) ? 'ok' : 'wet'
              return (
                <div key={m} className={`month ${cls}`}>
                  <span>{m}</span>
                </div>
              )
            })}
          </div>
          <div className="month-legend">
            <span className="legend-dot peak" /> Peak Season
            <span className="legend-dot ok" /> Good
            <span className="legend-dot wet" /> Hot / Rainy
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">🛕 Nakhon Pathom</div>
          <p>Thailand's First City · Heart of Central Thailand</p>
        </div>
        <div className="footer-links">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`}>
              {link}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Nakhon Pathom Province Guide · Made with ❤️ for Thailand</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Attractions />
      <SacredSites />
      <GettingThere />
      <Footer />
    </>
  )
}
