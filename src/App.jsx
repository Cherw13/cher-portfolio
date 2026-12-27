import { useCallback, useState } from 'react'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import WelcomeScreen from './components/WelcomeScreen'
import PortfolioCursor from './components/PortfolioCursor'
import './styles/layout.css'

function App() {
  const [activePage, setActivePage] = useState('Home')
  const [welcomeVisible, setWelcomeVisible] = useState(true)
  const [theme, setTheme] = useState('light')
  const finishWelcome = useCallback(() => setWelcomeVisible(false), [])

  return (
    <div className="app-shell" data-theme={theme}>
      <div className={`portfolio-layout${welcomeVisible ? ' is-welcome-loading' : ''}`}>
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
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
