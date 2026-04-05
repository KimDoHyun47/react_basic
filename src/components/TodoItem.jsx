import { memo } from 'react'

function TodoItem({ id, text, done, onToggle }) {
  return (
    <li className={done ? 'done' : ''}>
      <button type="button" className="todo-toggle" onClick={() => onToggle(id)} aria-pressed={done}>
        {done ? '✓ ' : '○ '}
        {text}
      </button>
    </li>
  )
}

/**
 * React.memo
 * - props가 이전과 같으면 리렌더를 건너뜀. 부모가 자주 리렌더될 때 자식 비용을 줄임.
 * - 객체/함수 props는 참조가 바뀌면 효과가 줄어듦 → useCallback / useMemo와 함께 쓰는 경우가 많음.
 */
export default memo(TodoItem)
