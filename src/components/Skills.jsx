import { skillGroups } from '../data'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="03"
            title="What I build with"
            lead="The tools I reach for on every project, from markup and layout to the React components on top."
          />
        </Reveal>

        <dl className="skills">
          {skillGroups.map((group, index) => (
            <Reveal as="div" className="skills__row" key={group.label} delay={index * 60}>
              <dt className="skills__label mono">{group.label}</dt>
              <dd className="skills__items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
