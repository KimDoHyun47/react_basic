import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext.jsx'

export default function ThemeToggle() {
  const ctx = useContext(ThemeContext)
  if (!ctx) return null

  return (
    <button type="button" className="btn-secondary theme-toggle" onClick={ctx.toggleMode}>
      테마: {ctx.mode === 'dark' ? '다크' : '라이트'}
    </button>
  )
}
