import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p className="mono">© {new Date().getFullYear()} {profile.name}</p>
        <p className="mono site-footer__note">Designed and built with React in Tanta, Egypt</p>
        <a className="mono site-footer__top" href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
