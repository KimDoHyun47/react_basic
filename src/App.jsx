import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import TodoList from './components/TodoList.jsx'

/**
 * 3) state (useState)
 * - 컴포넌트 안에서 바뀌는 값은 state로 두고, setState로만 갱신 → 리렌더.
 * - 배열/객체는 불변 업데이트(복사 후 수정).
 */
function App() {
  const [todos, setTodos] = useState([
    { id: crypto.randomUUID(), text: '클릭해서 완료 토글', done: false },
    { id: crypto.randomUUID(), text: '아래 입력으로 항목 추가', done: false },
  ])
  const [draft, setDraft] = useState('')

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text, done: false }])
    setDraft('')
  }

  return (
    <div className="app">
      <Header stepLabel="state" title="React 학습 할 일" itemCount={todos.length} />

      <section className="note" aria-label="state 설명">
        <h2>이 단계에서 보는 것</h2>
        <p>
          <code>useState</code>로 목록·입력값 관리, <code>onToggle</code> 콜백을 props로 내려 자식이
          부모 state를 간접 갱신.
        </p>
      </section>

      <section className="todo-card" aria-label="할 일 목록">
        <h2>할 일</h2>
        <TodoList todos={todos} onToggle={handleToggle} />
        <form className="add-form" onSubmit={handleSubmit}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="새 할 일"
            aria-label="새 할 일"
          />
          <button type="submit">추가</button>
        </form>
      </section>
    </div>
  )
}

export default App
