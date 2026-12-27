export default function SectionHead({ index, title, lead }) {
  return (
    <header className="section__head">
      <span className="section__index mono" aria-hidden="true">
        {index}
      </span>
      <div className="section__headtext">
        <h2 className="section__title">{title}</h2>
        {lead ? <p className="section__lead">{lead}</p> : null}
      </div>
    </header>
  )
}
