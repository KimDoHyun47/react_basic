import './App.css'
import Header from './components/Header.jsx'
import TodoList from './components/TodoList.jsx'

/**
 * 2) props
 * - 컴포넌트를 작게 나누고, 데이터는 부모 → 자식으로만 내려보냅니다.
 * - 자식이 부모를 바꾸려면 "콜백 함수"를 props로 내려야 함 → 다음 단계(state)에서 연결.
 */
function App() {
  const todos = [
    { id: 'a', text: 'props: Header, TodoList, TodoItem', done: true },
    { id: 'b', text: '다음: useState로 목록을 상태로', done: false },
  ]

  return (
    <div className="app">
      <Header stepLabel="props" title="React 학습 할 일" itemCount={todos.length} />

      <section className="note" aria-label="props 설명">
        <h2>이 단계에서 보는 것</h2>
        <p>
          <code>Header</code>에 문자열·숫자 전달, <code>TodoList</code>에 <code>todos</code> 배열 전달,
          내부에서 <code>TodoItem</code>으로 쪼개기.
        </p>
      </section>

      <section className="todo-card" aria-label="할 일 목록">
        <h2>할 일 (정적, props로 전달)</h2>
        <TodoList todos={todos} />
      </section>
    </div>
  )
}

export default App
