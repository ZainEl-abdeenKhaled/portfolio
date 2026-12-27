import { education } from '../data'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="05"
            title="Education & training"
            lead="A computer science degree, and a web design program I finished with a 92% final score."
          />
        </Reveal>

        <ul className="education">
          {education.map((item, index) => (
            <Reveal as="li" className="education__item" key={item.title} delay={index * 80}>
              <div className="education__head">
                <h3 className="education__title">{item.title}</h3>
                {item.badge ? <span className="badge">{item.badge}</span> : null}
              </div>
              <p className="education__org">{item.org}</p>
              <p className="education__detail">{item.detail}</p>
              <p className="education__period mono">{item.period}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
