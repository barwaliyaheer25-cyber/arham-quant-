import { useEffect } from 'react'
import { FIRM, SERVICES } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

/* Dedicated page for one product, shown at #/product/<id>. */
export default function ProductPage({ id, onEnquire }) {
  const s = SERVICES.find((x) => x.id === id) || SERVICES[0]
  const others = SERVICES.filter((x) => x.id !== s.id)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${s.name} · ${FIRM.brand}`
    return () => {
      document.title = `${FIRM.brand} | ${FIRM.tagline}`
    }
  }, [s])

  return (
    <div className={`product tone-${s.color}`}>
      <section className="product-hero">
        <div className="container">
          <a href="#services" className="product-back">
            ← All services
          </a>
          <span className="pill">{s.tag}</span>
          <h1>{s.name}</h1>
          <p className="lead">{s.text}</p>
          <div className="product-stats">
            {s.stats.map((x) => (
              <div key={x.v}>
                <strong>{x.k}</strong>
                <span>{x.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container product-grid">
          <Reveal className="product-about">
            <span className="eyebrow">About the strategy</span>
            <h2>How {s.name} works</h2>
            {s.about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={100} className="product-side card">
            <h3>Key features</h3>
            <ul className="check-list">
              {s.features.map((f) => (
                <li key={f}>
                  <Icon name="check" size={16} /> {f}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn-primary" onClick={() => onEnquire(s.name)}>
              Enquire about {s.name} <Icon name="arrow" size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">The process</span>
            <h2>Four steps, every time</h2>
          </Reveal>
          <ol className="product-steps">
            {s.process.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 80} className="product-step">
                <span className="product-step-n">{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </ol>
          <p className="product-disclaimer">
            <Icon name="alert" size={16} /> Investments in the securities market are subject to market risks. Returns
            are not guaranteed. We provide research only and do not manage funds or execute trades.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Explore more</span>
            <h2>Our other strategies</h2>
          </Reveal>
          <div className="product-others">
            {others.map((o) => (
              <a key={o.id} href={`#/product/${o.id}`} className={`product-other card tone-${o.color}`}>
                <strong>{o.name}</strong>
                <span>{o.tag}</span>
                <Icon name="arrow" size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
