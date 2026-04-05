import './App.css'

/**
 * 1) JSX
 * - HTML이 아니라 JavaScript 안의 XML 비슷한 문법입니다. → 트랜스파일 후 createElement 호출.
 * - class 대신 className, for 대신 htmlFor.
 * - 중괄호 { } 안에 JS 표현식(값)을 넣을 수 있습니다.
 * - 조건/반복도 JS로 작성 후 { }에 넣습니다.
 * - 리스트를 map 할 때는 형제 요소 구분을 위해 key가 필요합니다.
 */
function App() {
  const stepLabel = 'JSX'
  const itemCount = 2

  const todos = [
    { id: 'a', text: 'JSX: 표현식과 className', done: true },
    { id: 'b', text: '다음: props로 컴포넌트 나누기', done: false },
  ]

  return (
    <div className="app">
      <header>
        <span className="lesson-badge">단계 1 · {stepLabel}</span>
        <h1>React 학습 할 일</h1>
        <p>
          항목 수: <strong>{itemCount}</strong> (중괄호로 값 출력)
        </p>
      </header>

      <section className="note" aria-label="JSX 설명">
        <h2>이 단계에서 보는 것</h2>
        <p>
          <code>{'{변수}'}</code>, <code>className</code>, 삼항/논리 연산,{' '}
          <code>array.map</code> 과 <code>key</code>
        </p>
        <p className="hint">아직 버튼으로 바꾸는 건 없음 → 다음 단계에서 props·state로 연결합니다.</p>
      </section>

      <section className="todo-card" aria-label="할 일 목록(정적)">
        <h2>할 일 (정적 데이터)</h2>
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.done ? 'done' : ''}>
              {todo.done ? '✓ ' : '○ '}
              {todo.text}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default App
