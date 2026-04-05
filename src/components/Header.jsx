export default function Header({ step, stepLabel, title, itemCount }) {
  return (
    <header>
      <span className="lesson-badge">
        단계 {step} · {stepLabel}
      </span>
      <h1>{title}</h1>
      <p>
        항목 수: <strong>{itemCount}</strong>
      </p>
    </header>
  )
}
