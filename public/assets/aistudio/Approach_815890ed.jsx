import { APPROACH } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

export default function Approach() {
  return (
    <section id="approach" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Our Approach</span>
          <h2>Numbers first. Judgement second. Discipline always.</h2>
          <p>Models find the candidates; analysts decide what is worth your attention. Here is how an idea reaches you.</p>
        </Reveal>
        <ol className="ap-grid">
          {APPROACH.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 80} className="ap">
              <div className="ap-top">
                <span className="ap-icon">
                  <Icon name={a.icon} size={22} />
                </span>
                <span className="ap-n">0{i + 1}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
