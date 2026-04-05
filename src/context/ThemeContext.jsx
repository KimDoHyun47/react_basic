import { createContext, useEffect, useMemo, useState } from 'react'

export const ThemeContext = createContext(null)

function readInitialMode() {
  try {
    const saved = localStorage.getItem('react-learn-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* ignore */
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

/**
 * 6) useContext
 * - 트리 상위 Provider의 value를 하위에서 구독. props drilling 없이 공유 상태/함수 전달.
 */
export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(readInitialMode)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode)
    try {
      localStorage.setItem('react-learn-theme', mode)
    } catch {
      /* ignore */
    }
  }, [mode])

  const value = useMemo(
    () => ({
      mode,
      toggleMode: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
    }),
    [mode],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
