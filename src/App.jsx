import './App.css'

const NAV_LINKS = ['About', 'Activities', 'Beaches', 'Getting There']

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">🌊 Koh Tao</div>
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
        <span className="hero-badge">Thailand&#39;s Dive Paradise</span>
        <h1 className="hero-title">Discover Koh Tao</h1>
        <p className="hero-subtitle">
          A tropical island jewel in the Gulf of Thailand — world-class diving,
          crystal-clear waters, and breathtaking sunsets await.
        </p>
        <div className="hero-actions">
          <a href="#activities" className="btn btn-primary">Explore Activities</a>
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
          <span className="section-tag">The Island</span>
          <h2>About Koh Tao</h2>
          <p className="section-subtitle">
            A hidden gem that captures the heart of every traveller
          </p>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Koh Tao — meaning <em>Turtle Island</em> — is a small island in the
              Chumphon Archipelago off the west coast of the Gulf of Thailand. Covering
              just 21 km², it is renowned as one of the world&#39;s best places to learn
              scuba diving at an affordable price.
            </p>
            <p>
              Once a remote fishing village, Koh Tao has grown into a vibrant hub for
              divers, snorkellers, and beach lovers alike, while still retaining the
              laid-back charm of a Thai island paradise.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">21 km²</span>
                <span className="stat-label">Island Size</span>
              </div>
              <div className="stat">
                <span className="stat-number">100+</span>
                <span className="stat-label">Dive Sites</span>
              </div>
              <div className="stat">
                <span className="stat-number">30°C</span>
                <span className="stat-label">Avg Temperature</span>
              </div>
              <div className="stat">
                <span className="stat-number">10m+</span>
                <span className="stat-label">Avg Visibility</span>
              </div>
            </div>
          </div>
          <div className="about-image-wrap">
            <div className="about-image">
              <div className="image-placeholder">
                <span>🐢</span>
                <p>Turtle Island</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const ACTIVITIES = [
  {
    icon: '🤿',
    title: 'Scuba Diving',
    desc: 'Koh Tao is one of the cheapest places in the world to get PADI certified. Encounter whale sharks, turtles, and vibrant coral reefs.',
    tag: 'Most Popular',
  },
  {
    icon: '🐠',
    title: 'Snorkelling',
    desc: 'No certification required — grab a mask and fins and explore the stunning shallow reefs right off the beach.',
    tag: 'Beginner Friendly',
  },
  {
    icon: '🏄',
    title: 'Water Sports',
    desc: 'Kayaking, paddleboarding, cliff jumping, and wakeboarding — the island has something for every thrill-seeker.',
    tag: 'Adventure',
  },
  {
    icon: '🥾',
    title: 'Hiking',
    desc: 'Trek through jungle trails to reach secluded viewpoints and panoramic vistas overlooking the Gulf of Thailand.',
    tag: 'Nature',
  },
  {
    icon: '🧘',
    title: 'Yoga & Wellness',
    desc: 'Unwind with sunrise yoga sessions, meditation retreats, and traditional Thai massages in a tropical setting.',
    tag: 'Wellness',
  },
  {
    icon: '🌅',
    title: 'Sunset Watching',
    desc: 'Head to Sai Nuan or John Suwan viewpoint for legendary sunsets that paint the sky in gold and crimson.',
    tag: 'Must-Do',
  },
]

function Activities() {
  return (
    <section className="section activities" id="activities">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Things To Do</span>
          <h2>Activities</h2>
          <p className="section-subtitle">
            From underwater adventures to hilltop vistas, Koh Tao never runs out of experiences
          </p>
        </div>
        <div className="activities-grid">
          {ACTIVITIES.map((a) => (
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

const BEACHES = [
  {
    name: 'Sairee Beach',
    desc: "Koh Tao's longest and most popular beach — lined with bars, restaurants, and dive shops with a lively atmosphere day and night.",
    emoji: '🏖️',
    vibe: 'Lively',
  },
  {
    name: 'Haad Tien',
    desc: 'A secluded bay on the east coast only accessible by boat or a short jungle hike — perfect for peace and privacy.',
    emoji: '🌿',
    vibe: 'Secluded',
  },
  {
    name: 'Shark Bay',
    desc: "Famous for its resident black-tip reef sharks that can be spotted from the shore. A snorkeller's paradise.",
    emoji: '🦈',
    vibe: 'Wildlife',
  },
  {
    name: 'Ao Leuk',
    desc: 'A calm, shallow bay ideal for families and beginners. The crystal-clear water reveals colourful coral and fish.',
    emoji: '🐡',
    vibe: 'Family Friendly',
  },
]

function Beaches() {
  return (
    <section className="section beaches" id="beaches">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Coastline</span>
          <h2>Beaches</h2>
          <p className="section-subtitle">
            Each bay has its own character — find the one that&#39;s perfect for you
          </p>
        </div>
        <div className="beaches-grid">
          {BEACHES.map((beach) => (
            <div className="beach-card" key={beach.name}>
              <div className="beach-emoji">{beach.emoji}</div>
              <div className="beach-info">
                <div className="beach-vibe">{beach.vibe}</div>
                <h3>{beach.name}</h3>
                <p>{beach.desc}</p>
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
    icon: '✈️',
    from: 'By Air',
    detail:
      'Fly into Surat Thani (SUB) or Bangkok (BKK). From Surat Thani, connect by bus + ferry. From Bangkok, take the overnight train south.',
  },
  {
    icon: '🚢',
    from: 'By Ferry',
    detail:
      'Ferries depart daily from Chumphon Pier (2 hrs) and from Surat Thani/Don Sak Pier (6 hrs). High-speed catamarans are also available.',
  },
  {
    icon: '🚂',
    from: 'By Train',
    detail:
      'Take the overnight sleeper train from Bangkok to Chumphon, then catch the morning ferry to Koh Tao — a classic Thai travel experience.',
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const PEAK_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Jul', 'Aug']
const OK_MONTHS = ['Jun', 'Sep', 'Dec']

function GettingThere() {
  return (
    <section className="section getting-there" id="getting-there">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Travel</span>
          <h2>Getting There</h2>
          <p className="section-subtitle">Koh Tao is well connected — the journey is part of the adventure</p>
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
            <span className="legend-dot wet" /> Wet Season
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
          <div className="footer-logo">🌊 Koh Tao</div>
          <p>Thailand&#39;s Dive Paradise in the Gulf of Thailand</p>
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
        <p>© {new Date().getFullYear()} Koh Tao Island Guide · Made with ❤️ for Thailand</p>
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
      <Activities />
      <Beaches />
      <GettingThere />
      <Footer />
    </>
  )
}
