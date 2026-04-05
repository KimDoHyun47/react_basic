/** onToggle: 부모가 내려준 콜백으로 "역방향" 이벤트 전달 */
export default function TodoItem({ id, text, done, onToggle }) {
  return (
    <li className={done ? 'done' : ''}>
      <button type="button" className="todo-toggle" onClick={() => onToggle(id)} aria-pressed={done}>
        {done ? '✓ ' : '○ '}
        {text}
      </button>
    </li>
  )
}
