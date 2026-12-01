import { SERVICES } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

function ServiceCard({ s, i, onEnquire }) {
  return (
    <Reveal delay={i * 90} className={`svc tone-${s.color}`}>
      <span className="svc-num">0{i + 1}</span>
      <h3>{s.name}</h3>
      <span className="svc-tag">{s.tag}</span>
      <p>{s.text}</p>
      <ul className="check-list">
        {s.features.map((f) => (
          <li key={f}>
            <Icon name="check" size={16} /> {f}
          </li>
        ))}
      </ul>
      <div className="svc-actions">
        <a href={`#/product/${s.id}`} className="btn btn-dark btn-sm">
          Explore {s.name} <Icon name="arrow" size={16} />
        </a>
        <a href="#contact" className="link" onClick={() => onEnquire(s.name)}>
          Enquire
        </a>
      </div>
    </Reveal>
  )
}

export default function Services({ onEnquire }) {
  return (
    <section id="services" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Our Services</span>
          <h2>Three research strategies, one discipline</h2>
          <p>
            Long-term stock SIP, growth stocks or sector ETFs. We provide the research; you invest through your own
            broker and demat account.
          </p>
        </Reveal>
        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} s={s} i={i} onEnquire={onEnquire} />
          ))}
        </div>
      </div>
    </section>
  )
}
