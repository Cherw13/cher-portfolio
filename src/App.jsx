import { useCallback, useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import WelcomeScreen from './components/WelcomeScreen'
import PortfolioCursor from './components/PortfolioCursor'
import { hashToPage, pageToHash } from './data/routes'
import './styles/layout.css'

function App() {
  const [activePage, setActivePage] = useState(() => hashToPage(window.location.hash))
  const [welcomeVisible, setWelcomeVisible] = useState(true)
  const [theme, setTheme] = useState('light')
  const finishWelcome = useCallback(() => setWelcomeVisible(false), [])
  const navigate = useCallback((page) => {
    window.location.hash = pageToHash(page)
  }, [])

  useEffect(() => {
    const handleHashChange = () => setActivePage(hashToPage(window.location.hash))

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <div className="app-shell" data-theme={theme}>
      <div className={`portfolio-layout${welcomeVisible ? ' is-welcome-loading' : ''}`}>
        <Sidebar activePage={activePage} onNavigate={navigate} />
        <MainContent
          activePage={activePage}
          theme={theme}
          onToggleTheme={() => setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')}
        />
      </div>
      {welcomeVisible && <WelcomeScreen onComplete={finishWelcome} />}
      <PortfolioCursor />
    </div>
  )
}

export default App
