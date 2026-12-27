import { projects } from '../data'
import BrowserFrame from './BrowserFrame.jsx'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="02"
            title="Selected work"
            lead="Three builds, from a restaurant landing page made during my NTI training to an invoice and stock system now used for a wholesale business."
          />
        </Reveal>

        <div className="work">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              className={`work-row${index % 2 === 1 ? ' work-row--flip' : ''}`}
            >
              <div className="work-row__body">
                <p className="proj__meta">
                  <span className="proj__no">{project.index}</span>
                  <span className="proj__rule" aria-hidden="true" />
                  <span>{project.type}</span>
                  <span className="proj__year">{project.year}</span>
                </p>

                <h3 className="proj__title">{project.title}</h3>
                <p className="proj__summary">{project.summary}</p>

                <ul className="proj__points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <ul className="proj__stack">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="proj__links">
                  {project.links.map((link) => (
                    <a key={link.href} className="link" href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                      <span className="link__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="work-row__visual">
                <BrowserFrame image={project.image} url={project.url} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
