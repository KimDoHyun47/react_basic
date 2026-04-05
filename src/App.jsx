import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
 * 7) memo · useCallback · useMemo
 * - useCallback: 함수 참조를 deps가 같을 때 유지 → memo된 자식에 넘길 콜백에 자주 사용.
 * - useMemo: 값(필터링 결과 등)을 deps가 같을 때 재사용.
 */
function App() {
  const [todos, setTodos] = useState(readTodosFromStorage)
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState('all')
  const inputRef = useRef(null)
  const listTopRef = useRef(null)

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.done)
    if (filter === 'done') return todos.filter((t) => t.done)
    return todos
  }, [todos, filter])

  const handleToggle = useCallback((id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    const left = todos.filter((t) => !t.done).length
    document.title = left === 0 ? 'React 학습 — 모두 완료' : `React 학습 — 미완료 ${left}개`
  }, [todos])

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
      <Header step={7} stepLabel="memo · useCallback · useMemo" title="React 학습 할 일" itemCount={todos.length} />

      <section className="note" aria-label="최적화 훅 설명">
        <h2>이 단계에서 보는 것</h2>
        <p>
          <code>TodoItem</code>은 <code>memo</code>, <code>handleToggle</code>은 <code>useCallback</code>, 보이는 목록은{' '}
          <code>useMemo</code>로 필터링. 필터만 바꿀 때 완료된 행 등 변경 없는 항목의 리렌더를 줄입니다.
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
        <div className="filter-bar" role="group" aria-label="목록 필터">
          {[
            { id: 'all', label: '전체' },
            { id: 'active', label: '진행 중' },
            { id: 'done', label: '완료' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className={filter === f.id ? 'filter-active' : ''}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div ref={listTopRef} className="list-anchor" aria-hidden />
        <TodoList todos={visibleTodos} onToggle={handleToggle} />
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
