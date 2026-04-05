import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import TodoList from './components/TodoList.jsx'

const STORAGE_KEY = 'react-learn-todos'

const defaultTodos = [
  { id: 'seed-1', text: 'localStorage에 자동 저장됨', done: false },
  { id: 'seed-2', text: '탭 제목에 미완료 개수 표시', done: false },
]

function readTodosFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultTodos
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return defaultTodos
    return parsed
  } catch {
    return defaultTodos
  }
}

/**
 * 4) useEffect
 * - 렌더 이후 실행되는 부수 효과(side effect).
 * - 의존성 배열 [deps]: 바뀔 때마다 다시 실행. [] 이면 마운트 시 한 번(클린업은 언마운트).
 */
function App() {
  const [todos, setTodos] = useState(readTodosFromStorage)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    const left = todos.filter((t) => !t.done).length
    document.title = left === 0 ? 'React 학습 — 모두 완료' : `React 학습 — 미완료 ${left}개`
  }, [todos])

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
      <Header step={4} stepLabel="useEffect" title="React 학습 할 일" itemCount={todos.length} />

      <section className="note" aria-label="useEffect 설명">
        <h2>이 단계에서 보는 것</h2>
        <p>
          <code>todos</code>가 바뀔 때마다 <code>localStorage</code>에 저장,{' '}
          <code>document.title</code> 갱신.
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
