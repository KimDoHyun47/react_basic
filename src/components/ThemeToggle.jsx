import { useTheme } from '../hooks/useTheme.js'

export default function ThemeToggle() {
  const { mode, toggleMode } = useTheme()

  return (
    <button type="button" className="btn-secondary theme-toggle" onClick={toggleMode}>
      테마: {mode === 'dark' ? '다크' : '라이트'}
    </button>
  )
}
