import { useState, useEffect } from 'react'

export function useTheme(): [string, () => void] {
  const [theme, setTheme] = useState<string>(() => (typeof window !== 'undefined' && localStorage.getItem('theme')) || 'dark')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', theme)
      document.documentElement.setAttribute('data-theme', theme)
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return [theme, toggleTheme]
}

export default useTheme
