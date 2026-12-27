import { facts, profile } from '../data'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="01"
            title="A developer who starts with the layout"
            lead="Computer science degree, three months of formal web design training, and a year of building pages and tools in the browser."
          />
        </Reveal>

        <div className="about">
          <Reveal className="portrait">
            <picture>
              <source srcSet="img/portrait.webp" type="image/webp" />
              <img
                className="portrait__img"
                src="img/portrait.jpg"
                alt="Portrait of Zain Elabedeen Khaled"
                width="760"
                height="1013"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <p className="portrait__caption">
              <span>{profile.name}</span>
              <span>Tanta, Egypt</span>
            </p>
          </Reveal>

          <div className="about__body">
            <Reveal delay={80}>
              <p>
                I studied computers and information at Benha University, then went through the NTI
                Digital Egypt Youth Program to learn web design properly: layout, responsive
                behaviour, and the small decisions that make a page feel finished.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <p>
                Since then I have been building in the browser, from a restaurant landing page and a
                coffee shop site to an invoice and stock system for a wholesale business. I like the
                part where a layout has to survive a narrow phone screen, and the part where a
                component does one job well.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <dl className="facts">
                {facts.map((fact) => (
                  <div className="fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
