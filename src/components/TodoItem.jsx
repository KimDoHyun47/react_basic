/** 단일 할 일 한 줄 — 부모가 text, done, id를 props로 전달 */
export default function TodoItem({ id, text, done }) {
  return (
    <li id={id} className={done ? 'done' : ''}>
      {done ? '✓ ' : '○ '}
      {text}
    </li>
  )
}
