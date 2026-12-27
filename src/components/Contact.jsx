import { useState } from 'react'
import { profile } from '../data'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

const rows = [
  { label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { label: 'LinkedIn', value: 'in/zain-el-abedeen-khaled', href: profile.linkedin },
  { label: 'GitHub', value: profile.githubHandle, href: profile.github },
  { label: 'CV', value: 'Download the PDF', href: profile.cv },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section section--contact" id="contact">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="06"
            title="Let's build something"
            lead="I'm looking for a junior frontend or web design role, and I take on freelance work. Email is the fastest way to reach me."
          />
        </Reveal>

        <Reveal className="contact" delay={80}>
          <div className="contact__primary">
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button type="button" className="copy-btn" onClick={copyEmail} aria-live="polite">
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <dl className="contact__rows">
            {rows.map((row) => (
              <div className="contact__row" key={row.label}>
                <dt className="mono">{row.label}</dt>
                <dd>
                  <a
                    href={row.href}
                    {...(row.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                  >
                    {row.value}
                    <span className="link__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
