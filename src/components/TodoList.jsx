import TodoItem from './TodoItem.jsx'

/** todos 배열을 props로 받아 map으로 TodoItem 렌더 */
export default function TodoList({ todos }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} id={todo.id} text={todo.text} done={todo.done} />
      ))}
    </ul>
  )
}
