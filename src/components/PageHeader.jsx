import { Moon, Sun } from 'lucide-react'
import '../styles/page-header.css'

function PageHeader({ pageTitle, theme, onToggleTheme }) {
  const isDark = theme === 'dark'
  const ThemeIcon = isDark ? Sun : Moon

  return (
    <header className="page-header">
      <h1 className="page-title">{pageTitle}</h1>
      <button
        className="theme-toggle"
        type="button"
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        aria-pressed={isDark}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        onClick={onToggleTheme}
      >
        <ThemeIcon aria-hidden="true" />
      </button>
    </header>
  )
}

export default PageHeader
