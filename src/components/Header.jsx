/**
 * props: 부모가 자식에게 넘기는 읽기 전용 데이터(객체 형태).
 */
export default function Header({ stepLabel, title, itemCount }) {
  return (
    <header>
      <span className="lesson-badge">단계 2 · {stepLabel}</span>
      <h1>{title}</h1>
      <p>
        항목 수: <strong>{itemCount}</strong>
      </p>
    </header>
  )
}
