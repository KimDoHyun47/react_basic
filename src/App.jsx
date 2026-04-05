import { useEffect, useRef, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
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
 * 5) useRef
 * - .current에 DOM 노드나 임의 값을 담을 수 있음. ref 변경은 리렌더를 유발하지 않음.
 * - 여기서는 입력 포커스, 스크롤 앵커에 사용.
 */
function App() {
  const [todos, setTodos] = useState(readTodosFromStorage)
  const [draft, setDraft] = useState('')
  const inputRef = useRef(null)
  const listTopRef = useRef(null)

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
    queueMicrotask(() => inputRef.current?.focus())
  }

  return (
    <div className="app">
      <div className="app-top-bar">
        <ThemeToggle />
      </div>
      <Header step={6} stepLabel="useContext" title="React 학습 할 일" itemCount={todos.length} />

      <section className="note" aria-label="useContext 설명">
        <h2>이 단계에서 보는 것</h2>
        <p>
          <code>ThemeProvider</code> + <code>useContext(ThemeContext)</code>로 테마 토글.{' '}
          <code>document.documentElement</code>의 <code>data-theme</code>와 CSS 변수로 스타일 전환.
        </p>
      </section>

      <section className="todo-card" aria-label="할 일 목록">
        <div className="todo-card-toolbar">
          <h2 style={{ margin: 0, flex: '1 1 auto' }}>할 일</h2>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            목록 맨 위로
          </button>
        </div>
        <div ref={listTopRef} className="list-anchor" aria-hidden />
        <TodoList todos={todos} onToggle={handleToggle} />
        <form className="add-form" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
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
