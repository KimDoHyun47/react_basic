import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import TodoList from './components/TodoList.jsx'
import { useLocalStorageTodos } from './hooks/useLocalStorageTodos.js'

const STORAGE_KEY = 'react-learn-todos'

const defaultTodos = [
  { id: 'seed-1', text: 'localStorage에 자동 저장됨', done: false },
  { id: 'seed-2', text: '탭 제목에 미완료 개수 표시', done: false },
]

function App() {
  const [todos, setTodos] = useLocalStorageTodos(STORAGE_KEY, defaultTodos)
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
  }, [setTodos])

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
      <Header step={8} stepLabel="custom hook" title="React 학습 할 일" itemCount={todos.length} />

      <section className="note" aria-label="커스텀 훅 설명">
        <h2>이 단계에서 보는 것</h2>
        <p>
          <code>useLocalStorageTodos</code>로 저장소 동기화 로직 분리, <code>useTheme</code>으로 Context
          구독을 한 줄로 재사용.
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
