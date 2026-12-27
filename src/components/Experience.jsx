import { experience } from '../data'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="04"
            title="Experience"
            lead="Work outside of coursework: running a business day to day, and keeping IT equipment and networks running during military service."
          />
        </Reveal>

        <ol className="timeline">
          {experience.map((job, index) => (
            <Reveal as="li" className="timeline__item" key={job.role} delay={index * 80}>
              <p className="timeline__when mono">{job.period}</p>
              <div className="timeline__what">
                <h3 className="timeline__role">{job.role}</h3>
                <p className="timeline__org">{job.org}</p>
                <ul className="bullets">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
