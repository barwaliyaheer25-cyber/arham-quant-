import Icon from './Icon.jsx'

// The one place on the homepage that states registration (numbers are in Contact and the footer).
const ITEMS = [
  { icon: 'shield', title: 'SEBI Registered', text: 'Research Analyst' },
  { icon: 'badge', title: 'BSE Enlisted', text: 'Research entity' },
  { icon: 'chart', title: 'Data-driven', text: 'Five-factor quant model' },
  { icon: 'user', title: 'You stay in control', text: 'Research only, no money handling' },
]

export default function TrustStrip() {
  return (
    <div className="trust">
      <div className="container trust-grid">
        {ITEMS.map((it) => (
          <div key={it.title} className="trust-item">
            <span className="trust-icon">
              <Icon name={it.icon} size={20} />
            </span>
            <div>
              <strong>{it.title}</strong>
              <span>{it.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
