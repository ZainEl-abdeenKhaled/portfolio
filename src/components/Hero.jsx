import { useEffect, useRef } from 'react'
import { profile, projects } from '../data'
import BrowserFrame from './BrowserFrame.jsx'
import CodeCard from './CodeCard.jsx'

const featured = projects[1]

export default function Hero() {
  const stageRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const canTilt =
      window.matchMedia('(hover: hover) and (min-width: 1024px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canTilt) return

    const frame = stage.querySelector('.frame')
    let raf = 0

    const onMove = (event) => {
      const rect = stage.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        frame.style.setProperty('--tilt-y', `${x * 5}deg`)
        frame.style.setProperty('--tilt-x', `${-y * 4}deg`)
      })
    }

    const onLeave = () => {
      frame.style.setProperty('--tilt-y', '0deg')
      frame.style.setProperty('--tilt-x', '0deg')
    }

    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section className="hero" id="top">
      <div className="shell hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow mono">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Frontend developer · Tanta, Egypt
          </p>

          <h1 className="hero__title">
            Frontend development with a <em>designer&rsquo;s eye</em>.
          </h1>

          <p className="hero__lead">
            I&rsquo;m Zain, an entry-level web designer and frontend developer. I turn layouts into
            responsive interfaces in HTML, CSS, JavaScript and React, built to hold up on a small
            phone as well as a wide desktop.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#work">
              View selected work
            </a>
            <a className="btn btn--ghost" href={profile.cv} download>
              Download CV
              <span className="btn__icon" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>

          <p className="hero__status">
            <span className="status__dot" aria-hidden="true" />
            Open to junior frontend roles
          </p>
        </div>

        <div className="hero__stage" ref={stageRef}>
          <BrowserFrame image={featured.image} url={featured.url} priority />
          <CodeCard />
        </div>
      </div>
    </section>
  )
}
