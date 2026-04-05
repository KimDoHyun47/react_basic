export default function Header({ stepLabel, title, itemCount }) {
  return (
    <header>
      <span className="lesson-badge">단계 3 · {stepLabel}</span>
      <h1>{title}</h1>
      <p>
        항목 수: <strong>{itemCount}</strong>
      </p>
    </header>
  )
}
