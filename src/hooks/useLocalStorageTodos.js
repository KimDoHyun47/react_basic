import { useEffect, useState } from 'react'

function readTodos(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback
    return parsed
  } catch {
    return fallback
  }
}

/**
 * 8) 커스텀 훅
 * - use로 시작하는 함수로, 다른 훅을 조합해 재사용 가능한 로직을 묶습니다.
 */
export function useLocalStorageTodos(storageKey, defaultTodos) {
  const [todos, setTodos] = useState(() => readTodos(storageKey, defaultTodos))

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(todos))
  }, [storageKey, todos])

  return [todos, setTodos]
}
