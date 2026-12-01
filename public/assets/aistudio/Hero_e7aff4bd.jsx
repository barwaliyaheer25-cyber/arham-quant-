import { FIRM } from '../data.js'
import mark from '../assets/mark.png'
import Icon from './Icon.jsx'

/* Illustration only: a stylised research dashboard. Nothing here is real market data. */
const AREA = 'M0,150 C40,140 60,120 95,124 C130,128 150,96 190,92 C230,88 250,70 290,58 C320,49 345,30 380,22'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-blob b1" aria-hidden="true" />
      <div className="hero-blob b2" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill">
            <i className="pill-dot" /> Quant-driven equity research
          </span>
          <h1>
            Research that <span className="hl">earns trust.</span>
          </h1>
          <p className="lead">
            {FIRM.brand} pairs rules-based quantitative screening with hands-on analyst research, so every idea comes
            with the numbers, the reasoning and the risks laid out clearly.
          </p>
          <div className="hero-actions">
            <a href="#services" className="btn btn-primary">
              Explore strategies <Icon name="arrow" size={18} />
            </a>
            <a href="#approach" className="btn btn-ghost">
              How we research
            </a>
          </div>
          <ul className="hero-proof">
            <li>
              <span className="hp-ic g">
                <Icon name="check" size={13} />
              </span>
              Rule-based process
            </li>
            <li>
              <span className="hp-ic y">
                <Icon name="check" size={13} />
              </span>
              No tips, no hype
            </li>
            <li>
              <span className="hp-ic n">
                <Icon name="check" size={13} />
              </span>
              Clear entry & exit rules
            </li>
          </ul>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-card">
            <div className="art-head">
              <img src={mark} alt="" width={30} height={30} />
              <div>
                <strong>Research dashboard</strong>
                <span>Insights today · Wealth tomorrow</span>
              </div>
            </div>
            <svg viewBox="0 0 380 170" className="art-chart" preserveAspectRatio="none">
              <defs>
                <linearGradient id="artG" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#4fa83f" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#4fa83f" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="artL" x1="0" x2="1">
                  <stop offset="0" stopColor="#0a3a6b" />
                  <stop offset="0.6" stopColor="#3e9b45" />
                  <stop offset="1" stopColor="#a9cf38" />
                </linearGradient>
              </defs>
              {[40, 85, 130].map((y) => (
                <line key={y} x1="0" x2="380" y1={y} y2={y} className="art-grid" />
              ))}
              <path d={`${AREA} L380,170 L0,170 Z`} fill="url(#artG)" />
              <path d={AREA} className="art-line" stroke="url(#artL)" pathLength="1" />
              <circle cx="380" cy="22" r="6" className="art-dot" />
            </svg>
            <div className="art-tiles">
              <div className="t-g">
                <span>Quality</span>
                <i style={{ '--w': '82%' }} />
              </div>
              <div className="t-y">
                <span>Valuation</span>
                <i style={{ '--w': '64%' }} />
              </div>
              <div className="t-n">
                <span>Risk</span>
                <i style={{ '--w': '72%' }} />
              </div>
            </div>
          </div>

          <div className="art-float f1">
            <span className="fl-ic y">
              <Icon name="chart" size={16} />
            </span>
            Research driven
          </div>
          <div className="art-float f2">
            <span className="fl-ic g">
              <Icon name="shield" size={16} />
            </span>
            Risk checked
          </div>
          <div className="art-float f3">
            <span className="fl-ic n">
              <Icon name="badge" size={16} />
            </span>
            Wealth focused
          </div>
        </div>
      </div>
    </section>
  )
}
