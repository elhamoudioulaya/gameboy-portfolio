import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import GameBoyShell from './components/GameBoyShell'
import BootScreen from './components/screens/BootScreen'
import MainMenu from './components/screens/MainMenu'
import AboutScreen from './components/screens/AboutScreen'
import ProjectsScreen from './components/screens/ProjectsScreen'
import SkillsScreen from './components/screens/SkillsScreen'
import ContactScreen from './components/screens/ContactScreen'
import { projects } from './data/content'

type Scene = 'boot' | 'menu' | 'about' | 'projects' | 'skills' | 'contact'

const MENU_ITEMS = ['ABOUT', 'PROJECTS', 'SKILLS', 'CONTACT']

function App() {
  const [scene, setScene] = useState<Scene>('boot')
  const [menuIndex, setMenuIndex] = useState(0)
  const [projectIndex, setProjectIndex] = useState(0)
  const [viewingProjectDetail, setViewingProjectDetail] = useState(false)
  const [cartridgeLoading, setCartridgeLoading] = useState(false)
  const cartridgeTimer = useRef<number | null>(null)

  const goToMenuTarget = useCallback((index: number) => {
    const target = MENU_ITEMS[index]
    if (target === 'ABOUT') setScene('about')
    if (target === 'PROJECTS') setScene('projects')
    if (target === 'SKILLS') setScene('skills')
    if (target === 'CONTACT') setScene('contact')
  }, [])

  const handleDpad = useCallback(
    (dir: 'up' | 'down' | 'left' | 'right') => {
      if (scene === 'menu' && (dir === 'up' || dir === 'down')) {
        setMenuIndex((i) => {
          const next = dir === 'up' ? i - 1 : i + 1
          return Math.max(0, Math.min(MENU_ITEMS.length - 1, next))
        })
      }
      if (scene === 'projects' && !viewingProjectDetail && (dir === 'up' || dir === 'down')) {
        setProjectIndex((i) => {
          const next = dir === 'up' ? i - 1 : i + 1
          return Math.max(0, Math.min(projects.length - 1, next))
        })
      }
    },
    [scene, viewingProjectDetail],
  )

  const handleA = useCallback(() => {
    if (scene === 'menu') {
      goToMenuTarget(menuIndex)
    } else if (scene === 'projects' && !viewingProjectDetail && !cartridgeLoading) {
      setCartridgeLoading(true)
      cartridgeTimer.current = window.setTimeout(() => {
        cartridgeTimer.current = null
        setCartridgeLoading(false)
        setViewingProjectDetail(true)
      }, 750)
    }
  }, [scene, menuIndex, viewingProjectDetail, cartridgeLoading, goToMenuTarget])

  const handleB = useCallback(() => {
    if (scene === 'projects' && viewingProjectDetail) {
      setViewingProjectDetail(false)
      return
    }
    if (scene !== 'menu' && scene !== 'boot') {
      setScene('menu')
    }
  }, [scene, viewingProjectDetail])

  // Leaving PROJECTS while a cartridge is still loading has to cancel the pending
  // timer. Otherwise it fires against whatever scene came next and latches the
  // detail view open, so returning to PROJECTS skips the list entirely.
  useEffect(() => {
    if (scene === 'projects') return
    if (cartridgeTimer.current !== null) {
      clearTimeout(cartridgeTimer.current)
      cartridgeTimer.current = null
    }
    setCartridgeLoading(false)
    setViewingProjectDetail(false)
  }, [scene])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case 'ArrowUp':
          handleDpad('up')
          break
        case 'ArrowDown':
          handleDpad('down')
          break
        case 'ArrowLeft':
          handleDpad('left')
          break
        case 'ArrowRight':
          handleDpad('right')
          break
        case 'Enter':
        case ' ':
        case 'z':
        case 'Z':
          e.preventDefault()
          handleA()
          break
        case 'Escape':
        case 'Backspace':
        case 'x':
        case 'X':
          handleB()
          break
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleDpad, handleA, handleB])

  function renderScreen() {
    switch (scene) {
      case 'boot':
        return <BootScreen onDone={() => setScene('menu')} />
      case 'menu':
        return <MainMenu items={MENU_ITEMS} selectedIndex={menuIndex} />
      case 'about':
        return <AboutScreen />
      case 'projects':
        return (
          <ProjectsScreen
            selectedIndex={projectIndex}
            viewingDetail={viewingProjectDetail}
            loading={cartridgeLoading}
          />
        )
      case 'skills':
        return <SkillsScreen />
      case 'contact':
        return <ContactScreen />
    }
  }

  return (
    <GameBoyShell poweredOn={scene !== 'boot'} onDpad={handleDpad} onA={handleA} onB={handleB}>
      {renderScreen()}
    </GameBoyShell>
  )
}

export default App
