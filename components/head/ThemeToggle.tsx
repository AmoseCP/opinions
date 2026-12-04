'use client'

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement
    const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const next = current === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('opinions-theme', next)
    } catch {
      // The current page can still use the selected theme.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="切换浅色或深色主题" title="切换主题">
      <span className="moon" aria-hidden="true" />
      <span className="sun" aria-hidden="true">☀</span>
    </button>
  )
}
