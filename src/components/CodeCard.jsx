const code = [
  [['k', 'const'], ['f', ' Project'], ['p', ' = ({ title, stack }) => (']],
  [['p', '  <'], ['t', 'article'], ['a', ' className='], ['s', '"card"'], ['p', '>']],
  [['p', '    <'], ['t', 'h3'], ['p', '>{'], ['n', 'title'], ['p', '}</'], ['t', 'h3'], ['p', '>']],
  [['p', '    <'], ['t', 'Stack'], ['a', ' items='], ['p', '{'], ['n', 'stack'], ['p', '} />']],
  [['p', '  </'], ['t', 'article'], ['p', '>']],
  [['p', ')']],
]

export default function CodeCard() {
  return (
    <div className="code-card" aria-hidden="true">
      <div className="code-card__head">
        <span>Project.jsx</span>
        <span className="code-card__dots">
          <i />
          <i />
          <i />
        </span>
      </div>
      <pre className="code-card__body">
        <code>
          {code.map((line, index) => (
            <span className="code-line" key={index}>
              {line.map(([kind, text], part) => (
                <span className={`tk-${kind}`} key={part}>
                  {text}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
