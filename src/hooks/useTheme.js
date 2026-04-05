import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext.jsx'

/** ThemeContext를 한곳에서 구독 — 컴포넌트마다 useContext 경로를 반복하지 않음 */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme은 ThemeProvider 안에서만 사용하세요.')
  }
  return ctx
}
